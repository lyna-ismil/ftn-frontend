import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';

export interface RequestFormData {
  mode: 'create' | 'edit';
  request?: any;
}

@Component({
  selector: 'app-request-form-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule
  ],
  templateUrl: './request-form-dialog.component.html',
  styleUrls: ['./request-form-dialog.component.scss']
})
export class RequestFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<RequestFormDialogComponent>);
  data = inject<RequestFormData>(MAT_DIALOG_DATA);

  loading = signal(false);
  sponsors: any[] = [];

  types = ['ATHLETE', 'CLUB', 'EVENT'];
  priorities = ['HIGH', 'MEDIUM', 'LOW'];
  statuses = ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED'];

  form = this.fb.group({
    applicant: ['', Validators.required],
    applicantLogo: [''],
    type: ['ATHLETE', Validators.required],
    sponsorName: ['', Validators.required],
    amount: [0],
    priority: ['MEDIUM', Validators.required],
    status: ['PENDING']
  });

  constructor() {
    if (this.data.mode === 'edit' && this.data.request) {
      this.form.patchValue(this.data.request);
    }
  }

  ngOnInit() {
    // Load sponsors for dropdown
    this.sponsorService.getSponsors().subscribe(data => {
      this.sponsors = data;
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    const dto = this.form.value;

    // Auto-generate logo if not provided
    if (!dto.applicantLogo) {
      dto.applicantLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(dto.applicant || '')}&background=random`;
    }

    const request = this.data.mode === 'create'
      ? this.sponsorService.createRequest(dto)
      : this.sponsorService.updateRequest(this.data.request.id, dto);

    request.subscribe({
      next: (result) => {
        this.snackBar.open(
          `Request ${this.data.mode === 'create' ? 'created' : 'updated'} successfully!`,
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
