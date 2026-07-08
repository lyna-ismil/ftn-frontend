import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { 
  ChurnPredictionService, 
  AtRiskSponsor, 
  FeatureImportanceItem 
} from '../../services/churn-prediction.service';
import { SponsorRiskDialogComponent } from '../sponsor-risk-dialog/sponsor-risk-dialog.component';

@Component({
  selector: 'app-churn-prediction-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
    MatButtonModule,
    MatTableModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTooltipModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './churn-prediction-dashboard.component.html',
  styleUrls: ['./churn-prediction-dashboard.component.scss']
})
export class ChurnPredictionDashboardComponent implements OnInit {
  private churnService = inject(ChurnPredictionService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  atRiskSponsors = signal<AtRiskSponsor[]>([]);
  featureImportance = signal<FeatureImportanceItem[]>([]);
  
  riskThreshold = signal<number>(0.3);
  isLoading = signal<boolean>(true);
  isFiltering = signal<boolean>(false);
  
  displayedColumns: string[] = ['sponsorName', 'tier', 'churnProbability', 'riskLevel', 'daysUntilEnd', 'totalValueTnd', 'predictedValueLossTnd', 'actions'];

  ngOnInit() {
    this.loadAllData();
  }

  loadAllData() {
    this.isLoading.set(true);

    this.churnService.getFeatureImportance().subscribe({
      next: (fi) => {
        this.featureImportance.set(
          [...fi].sort((a, b) => (b.importance || 0) - (a.importance || 0))
        );
      }
    });

    this.churnService.getAtRiskSponsors(this.riskThreshold()).subscribe({
      next: (sponsors) => { 
        this.atRiskSponsors.set(sponsors); 
        this.isLoading.set(false);
      },
      error: () => { this.isLoading.set(false); }
    });
  }

  loadAtRisk() {
    this.churnService.getAtRiskSponsors(this.riskThreshold()).subscribe({
      next: (sponsors) => { 
        this.atRiskSponsors.set(sponsors); 
        this.isFiltering.set(false);
      },
      error: () => { this.isFiltering.set(false); }
    });
  }

  onThresholdChange() {
    this.isFiltering.set(true);
    this.loadAtRisk();
  }

  refreshScoring() {
    this.isFiltering.set(true);
    this.loadAtRisk();
    this.snackBar.open('Risk scoring refreshed from ML proxy.', 'Close', { duration: 2500 });
  }

  getRiskColor(level: string): string {
    if (!level) return 'primary';
    switch (level.toUpperCase()) {
      case 'CRITICAL': return 'warn';
      case 'HIGH': return 'accent';
      case 'MEDIUM': return 'primary';
      case 'LOW': return 'primary';
      default: return 'primary';
    }
  }

  getRiskBadgeClass(level: string): string {
    return level ? level.toLowerCase() : '';
  }

  get totalValueAtRisk(): number {
    return this.atRiskSponsors().reduce((sum, s) => sum + (s.predictedValueLossTnd || 0), 0);
  }

  get averageRiskScore(): number {
    const sponsors = this.atRiskSponsors();
    if (sponsors.length === 0) return 0;
    const sum = sponsors.reduce((total, s) => total + (s.churnProbability || 0), 0);
    return sum / sponsors.length;
  }

  viewSponsorRisk(sponsorId: string) {
    this.dialog.open(SponsorRiskDialogComponent, {
      width: '600px',
      data: { sponsorId }
    });
  }

  sendRetentionEmail(sponsor: AtRiskSponsor) {
    this.snackBar.open(`Opening retention email template for ${sponsor.sponsorName}...`, 'Close', { duration: 3000 });
  }

  getMaxFeatureImportance(): number {
    const fi = this.featureImportance();
    if (fi.length === 0) return 1;
    return Math.max(...fi.map(f => f.importance));
  }

}
