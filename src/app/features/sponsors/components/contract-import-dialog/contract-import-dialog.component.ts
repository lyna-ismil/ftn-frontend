import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SponsorService } from '../../services/sponsor.service';

@Component({
  selector: 'app-contract-import-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './contract-import-dialog.component.html',
  styleUrls: ['./contract-import-dialog.component.scss']
})
export class ContractImportDialogComponent {
  private sponsorService = inject(SponsorService);
  private dialogRef = inject(MatDialogRef<ContractImportDialogComponent>);

  file: File | null = null;
  sponsors = signal<any[]>([]);
  selectedSponsorId = signal<number | null>(null);
  isAnalyzing = signal(false);
  errorMessage = signal<string | null>(null);

  constructor() {
    this.sponsorService.getSponsors().subscribe(s => this.sponsors.set(s));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.file = input.files[0];
      this.errorMessage.set(null);
    }
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files?.length && files[0].type === 'application/pdf') {
      this.file = files[0];
      this.errorMessage.set(null);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onSubmit(): void {
    if (!this.file) return;

    this.isAnalyzing.set(true);
    this.errorMessage.set(null);

    this.sponsorService.importContract(this.file, this.selectedSponsorId() ?? undefined)
      .subscribe({
        next: (contract) => {
          this.isAnalyzing.set(false);
          this.dialogRef.close({ success: true, contractId: contract.id });
        },
        error: (err) => {
          this.isAnalyzing.set(false);
          this.errorMessage.set(err.error?.message || 'Failed to import contract. Please try again or select sponsor manually.');
        }
      });
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
