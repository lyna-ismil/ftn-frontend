import { Component, Inject, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

import { ChurnPredictionService, ChurnPrediction } from '../../services/churn-prediction.service';

@Component({
  selector: 'app-sponsor-risk-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './sponsor-risk-dialog.component.html',
  styleUrls: ['./sponsor-risk-dialog.component.scss']
})
export class SponsorRiskDialogComponent implements OnInit {
  private churnService = inject(ChurnPredictionService);
  
  prediction = signal<ChurnPrediction | null>(null);
  isLoading = signal<boolean>(true);

  constructor(
    public dialogRef: MatDialogRef<SponsorRiskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { sponsorId: string }
  ) {}

  ngOnInit() {
    this.churnService.getSponsorRisk(this.data.sponsorId).subscribe({
      next: (pred) => {
        this.prediction.set(pred);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  getRiskColor(level: string | undefined): string {
    if (!level) return 'primary';
    switch (level.toUpperCase()) {
      case 'CRITICAL': return 'warn';
      case 'HIGH': return 'accent';
      case 'MEDIUM': return 'primary';
      case 'LOW': return 'primary';
      default: return 'primary';
    }
  }

  close() {
    this.dialogRef.close();
  }
}
