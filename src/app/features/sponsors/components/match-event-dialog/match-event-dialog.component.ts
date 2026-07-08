import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { SponsorService } from '../../services/sponsor.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export interface MatchEventDialogData {
  sponsorId: number;
  sponsorName: string;
}

@Component({
  selector: 'app-match-event-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule, MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './match-event-dialog.component.html',
  styleUrls: ['./match-event-dialog.component.scss']
})
export class MatchEventDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<MatchEventDialogComponent>);
  data = inject<MatchEventDialogData>(MAT_DIALOG_DATA);

  loading = signal(false);
  evaluating = signal(false);
  availableEvents: any[] = [];
  aiEvaluation: any = null;

  packageTypes = ['NAMING_RIGHTS', 'BRANDING', 'MEDIA', 'PRODUCT_PLACEMENT'];

  form = this.fb.group({
    eventId: [null as number | null, Validators.required],
    packageType: ['', Validators.required],
    sponsorshipAmount: [null as number | null, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    this.sponsorService.getEvents().subscribe({
      next: data => {
        this.availableEvents = data;
      }
    });
  }

  evaluateMatch() {
    if (this.form.invalid) {
      this.snackBar.open('Please fill all required fields first', 'Close', { duration: 3000 });
      return;
    }
    
    this.evaluating.set(true);
    this.aiEvaluation = null;

    const payload = this.form.value;
    
    this.sponsorService.evaluateEventSponsorship(this.data.sponsorId, payload).subscribe({
      next: (evalData) => {
        this.aiEvaluation = evalData;
        this.evaluating.set(false);
      },
      error: () => {
        this.snackBar.open('AI Evaluation failed', 'Close', { duration: 3000 });
        this.evaluating.set(false);
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    
    this.loading.set(true);
    const dto = {
      ...this.form.value,
      aiEvaluation: this.aiEvaluation ? JSON.stringify(this.aiEvaluation) : null
    };

    this.sponsorService.matchEvent(this.data.sponsorId, dto).subscribe({
      next: (result) => {
        this.snackBar.open('Event successfully matched!', 'Close', { duration: 3000 });
        this.dialogRef.close(result);
      },
      error: () => {
        this.snackBar.open('Failed to match event', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }
}
