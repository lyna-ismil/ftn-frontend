import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';

export interface SponsorFormData {
  mode: 'create' | 'edit';
  sponsor?: any;
}

@Component({
  selector: 'app-sponsor-form-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule
  ],
  templateUrl: './sponsor-form-dialog.component.html',
  styleUrls: ['./sponsor-form-dialog.component.scss']
})
export class SponsorFormDialogComponent {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<SponsorFormDialogComponent>);
  data = inject<SponsorFormData>(MAT_DIALOG_DATA);

  loading = signal(false);

  tiers = ['PLATINUM', 'GOLD', 'SILVER', 'BRONZE'];
  statuses = ['ACTIVE', 'EXPIRING_SOON', 'INACTIVE'];

  form = this.fb.group({
    name: ['', Validators.required],
    tier: ['GOLD', Validators.required],
    description: [''],
    logoUrl: [''],
    website: [''],
    contactEmail: ['', Validators.email],
    status: ['ACTIVE', Validators.required],
    athletesCount: [0],
    competitionsCount: [0],
    startDate: [''],
    endDate: [''],
    totalValue: [0]
  });

  constructor() {
    if (this.data.mode === 'edit' && this.data.sponsor) {
      this.form.patchValue(this.data.sponsor);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    const dto = this.form.value;

    const request = this.data.mode === 'create'
      ? this.sponsorService.createSponsor(dto)
      : this.sponsorService.updateSponsor(this.data.sponsor.id, dto);

    request.subscribe({
      next: (result) => {
        this.snackBar.open(
          `Sponsor ${this.data.mode === 'create' ? 'created' : 'updated'} successfully!`,
          'Close', { duration: 3000 }
        );
        this.dialogRef.close(result);
      },
      error: () => {
        this.snackBar.open('Operation failed', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }
}
