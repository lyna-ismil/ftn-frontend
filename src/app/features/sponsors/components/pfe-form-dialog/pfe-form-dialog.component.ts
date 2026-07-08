import { Component, OnInit, Inject, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SponsorService } from '../../services/sponsor.service';

export interface PfeFormDialogData {
  sponsorId: number;
  pfe?: any; // If editing
}

@Component({
  selector: 'app-pfe-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule
  ],
  templateUrl: './pfe-form-dialog.component.html',
  styleUrls: ['./pfe-form-dialog.component.scss']
})
export class PfeFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private dialogRef = inject(MatDialogRef<PfeFormDialogComponent>);

  data = inject<PfeFormDialogData>(MAT_DIALOG_DATA);

  form!: FormGroup;
  isEditMode = false;
  loading = signal(false);

  ngOnInit() {
    this.isEditMode = !!this.data.pfe;
    this.initForm();
  }

  initForm() {
    const p = this.data.pfe;
    this.form = this.fb.group({
      studentName: [p?.studentName || '', Validators.required],
      studentEmail: [p?.studentEmail || '', [Validators.required, Validators.email]],
      university: [p?.university || '', Validators.required],
      specialty: [p?.specialty || '', Validators.required],
      pfeTitle: [p?.pfeTitle || '', Validators.required],
      pfeDescription: [p?.pfeDescription || ''],
      startDate: [p?.startDate ? new Date(p.startDate) : null, Validators.required],
      endDate: [p?.endDate ? new Date(p.endDate) : null, Validators.required],
      sponsorGrant: [p?.sponsorGrant || null, [Validators.required, Validators.min(0)]],
      status: [p?.status || 'PROPOSED', Validators.required],
      createLinkedContract: [false] // Only relevant for creation
    });
  }

  formatDate(date: Date | null): string | null {
    if (!date) return null;
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    const formVal = this.form.value;

    const payload = {
      id: this.data.pfe?.id || null,
      sponsorId: this.data.sponsorId,
      contractId: this.data.pfe?.contractId || null,
      studentName: formVal.studentName,
      studentEmail: formVal.studentEmail,
      university: formVal.university,
      specialty: formVal.specialty,
      pfeTitle: formVal.pfeTitle,
      pfeDescription: formVal.pfeDescription,
      startDate: this.formatDate(formVal.startDate),
      endDate: this.formatDate(formVal.endDate),
      status: formVal.status,
      sponsorGrant: formVal.sponsorGrant
    };

    if (this.isEditMode) {
      this.sponsorService.updatePFE(this.data.pfe.id, payload).subscribe({
        next: (result) => {
          this.loading.set(false);
          this.dialogRef.close(result);
        },
        error: () => {
          this.loading.set(false);
        }
      });
    } else {
      this.sponsorService.createPFE(payload, formVal.createLinkedContract).subscribe({
        next: (result) => {
          this.loading.set(false);
          this.dialogRef.close(result);
        },
        error: () => {
          this.loading.set(false);
        }
      });
    }
  }
}
