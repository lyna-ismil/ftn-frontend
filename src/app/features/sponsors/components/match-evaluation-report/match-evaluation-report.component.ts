import { Component, EventEmitter, Input, Output, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-match-evaluation-report',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  templateUrl: './match-evaluation-report.component.html',
  styleUrls: ['./match-evaluation-report.component.scss']
})
export class MatchEvaluationReportComponent {
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);

  @ViewChild('reportContent') reportContent!: ElementRef<HTMLElement>;

  @Input() evaluationData: any;
  @Output() back = new EventEmitter<void>();

  goBack() {
    this.back.emit();
  }

  proposeMatch() {
    if (!this.evaluationData?.id) {
      this.snackBar.open('Cannot propose match: missing match ID.', 'Close', { duration: 3000 });
      return;
    }
    this.sponsorService.proposeMatch(this.evaluationData.id).subscribe({
      next: () => {
        this.snackBar.open('Match proposed successfully!', 'Close', { duration: 3000 });
      },
      error: (err) => {
        console.error('Propose match failed', err);
        this.snackBar.open('Failed to propose match. Please try again.', 'Close', { duration: 3000 });
      }
    });
  }

  async exportPdf() {
    if (!this.reportContent?.nativeElement || !this.evaluationData) {
      this.snackBar.open('No report data to export', 'Close', { duration: 3000 });
      return;
    }

    this.snackBar.open('Generating PDF...', undefined, { duration: 1500 });

    try {
      const element = this.reportContent.nativeElement;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          // Hide the header actions in the cloned version for PDF
          const headerActions = clonedDoc.querySelector('.header-actions');
          if (headerActions) {
            (headerActions as HTMLElement).style.display = 'none';
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      let heightLeft = pdfHeight;
      let position = 0;

      // First page
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();

      // Additional pages if needed
      while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
      }

      // Generate filename: AthleteMatching_[AthleteName]_[Date].pdf
      const athleteName = (this.evaluationData.athleteName || 'Athlete')
        .replace(/[^a-zA-Z0-9]/g, '_');
      const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const filename = `AthleteMatching_${athleteName}_${dateStr}.pdf`;

      pdf.save(filename);
      this.snackBar.open('PDF downloaded successfully', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('PDF generation failed:', error);
      this.snackBar.open('Failed to generate PDF', 'Close', { duration: 3000 });
    }
  }

  getScoreColor(score: number): string {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#f59e0b';
    return '#ef4444';
  }
}
