import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';

export interface EventFormData {
  mode: 'create' | 'edit';
  event?: any;
}

@Component({
  selector: 'app-event-form-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatCheckboxModule, MatSnackBarModule
  ],
  templateUrl: './event-form-dialog.component.html',
  styleUrls: ['./event-form-dialog.component.scss']
})
export class EventFormDialogComponent {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<EventFormDialogComponent>);
  data = inject<EventFormData>(MAT_DIALOG_DATA);

  loading = signal(false);

  form = this.fb.group({
    name: ['', Validators.required],
    bannerUrl: [''],
    eventDate: [''],
    location: [''],
    athletesCount: [0],
    clubsCount: [0],
    audience: [''],
    streaming: [false],
    revenueTarget: [0]
  });

  constructor() {
    if (this.data.mode === 'edit' && this.data.event) {
      this.form.patchValue(this.data.event);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    const dto = this.form.value;

    const request = this.data.mode === 'create'
      ? this.sponsorService.createEvent(dto)
      : this.sponsorService.updateEvent(this.data.event.id, dto);

    request.subscribe({
      next: (result) => {
        this.snackBar.open(
          `Event ${this.data.mode === 'create' ? 'created' : 'updated'} successfully!`,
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
