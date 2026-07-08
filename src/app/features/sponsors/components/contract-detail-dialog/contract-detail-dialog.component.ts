import { Component, OnInit, Inject, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { SponsorService } from '../../services/sponsor.service';
import { AiAnalysisPanelComponent } from '../ai-analysis-panel/ai-analysis-panel.component';

export interface ContractDetailDialogData {
  contract: any;
}

@Component({
  selector: 'app-contract-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    AiAnalysisPanelComponent
  ],
  templateUrl: './contract-detail-dialog.component.html',
  styleUrls: ['./contract-detail-dialog.component.scss']
})
export class ContractDetailDialogComponent implements OnInit {
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<ContractDetailDialogComponent>);
  
  data = inject<ContractDetailDialogData>(MAT_DIALOG_DATA);

  contract = signal<any>(null);
  loading = signal(false);
  analyzing = signal(false);
  aiAnalysisResult = signal<any>(null);

  // Renewal Form
  showRenewForm = signal(false);
  newEndDate: Date | null = null;
  newValue: number | null = null;

  ngOnInit() {
    this.contract.set(this.data.contract);
    if (this.contract().aiSummary) {
      // Re-structure the persisted summary / clauses into the panel format if available
      this.aiAnalysisResult.set({
        contractSummary: this.contract().aiSummary,
        financialValue: { amount: this.contract().value, currency: this.contract().currency },
        duration: { start: this.contract().startDate, end: this.contract().endDate, autoRenewal: false },
        deliverables: [],
        exclusivity: { exists: false, sector: '' },
        risks: [],
        keyDates: [],
        clauses: this.contract().clauses || []
      });
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      this.snackBar.open('Only PDF files are supported', 'Close', { duration: 3000 });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.snackBar.open('File size exceeds the 10MB limit', 'Close', { duration: 3000 });
      return;
    }

    this.loading.set(true);
    this.sponsorService.uploadContractDocument(this.contract().id, file).subscribe({
      next: (updatedContract) => {
        this.contract.set(updatedContract);
        this.snackBar.open('Document uploaded successfully', 'Close', { duration: 3000 });
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to upload document', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  downloadDocument() {
    if (!this.contract().id) return;
    const url = `http://localhost:8080/api/sponsors/contracts/${this.contract().id}/document`;
    window.open(url, '_blank');
  }

  analyzeWithAI() {
    if (!this.contract().documentUrl) {
      this.snackBar.open('Please upload a contract document first', 'Close', { duration: 3000 });
      return;
    }

    this.analyzing.set(true);
    this.sponsorService.analyzeContract(this.contract().id).subscribe({
      next: (result) => {
        this.aiAnalysisResult.set(result);
        this.analyzing.set(false);
        this.snackBar.open('AI Analysis completed successfully', 'Close', { duration: 3000 });
        
        // Refresh contract metadata since summary and clauses were updated in DB
        this.refreshContract();
      },
      error: () => {
        this.snackBar.open('AI Analysis failed', 'Close', { duration: 3000 });
        this.analyzing.set(false);
      }
    });
  }

  refreshContract() {
    this.sponsorService.getContract(this.contract().id).subscribe({
      next: (updated) => {
        this.contract.set(updated);
      }
    });
  }

  changeStatus(status: string) {
    this.loading.set(true);
    this.sponsorService.changeContractStatus(this.contract().id, status).subscribe({
      next: (updated) => {
        this.contract.set(updated);
        this.snackBar.open(`Status changed to ${status}`, 'Close', { duration: 3000 });
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to change status', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  toggleRenewForm() {
    this.showRenewForm.set(!this.showRenewForm());
    if (this.showRenewForm()) {
      this.newEndDate = null;
      this.newValue = this.contract().value;
    }
  }

  formatDate(date: Date | null): string | null {
    if (!date) return null;
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  submitRenewal() {
    if (!this.newEndDate) {
      this.snackBar.open('Please select a new end date', 'Close', { duration: 3000 });
      return;
    }

    this.loading.set(true);
    const payload = {
      newEndDate: this.formatDate(this.newEndDate),
      newValue: this.newValue
    };

    this.sponsorService.renewContract(this.contract().id, payload).subscribe({
      next: (renewedContract) => {
        this.snackBar.open('Contract successfully renewed!', 'Close', { duration: 3000 });
        this.loading.set(false);
        this.dialogRef.close(true); // Close to trigger list refresh
      },
      error: () => {
        this.snackBar.open('Failed to renew contract', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }
}
