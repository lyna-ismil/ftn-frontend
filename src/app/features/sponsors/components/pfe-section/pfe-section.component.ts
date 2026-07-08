import { Component, OnInit, Input, OnChanges, SimpleChanges, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SponsorService } from '../../services/sponsor.service';
import { PfeFormDialogComponent } from '../pfe-form-dialog/pfe-form-dialog.component';

@Component({
  selector: 'app-pfe-section',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatDialogModule,
    MatSnackBarModule,
    MatMenuModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './pfe-section.component.html',
  styleUrls: ['./pfe-section.component.scss']
})
export class PfeSectionComponent implements OnInit, OnChanges {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @Input() sponsorId: number | null = null;

  pfes = signal<any[]>([]);
  loading = signal(false);

  displayedColumns: string[] = ['studentName', 'university', 'pfeTitle', 'sponsorGrant', 'status', 'period', 'actions'];

  ngOnInit() {
    this.loadPFEs();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['sponsorId']) {
      this.loadPFEs();
    }
  }

  loadPFEs() {
    if (!this.sponsorId) {
      this.pfes.set([]);
      return;
    }
    this.loading.set(true);
    this.sponsorService.getPFEs(this.sponsorId).subscribe({
      next: (data) => {
        this.pfes.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load PFE records', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  openAddDialog() {
    if (!this.sponsorId) return;
    const dialogRef = this.dialog.open(PfeFormDialogComponent, {
      width: '600px',
      data: { sponsorId: this.sponsorId }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPFEs();
      }
    });
  }

  editPfe(pfe: any) {
    const dialogRef = this.dialog.open(PfeFormDialogComponent, {
      width: '600px',
      data: { sponsorId: this.sponsorId, pfe }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPFEs();
      }
    });
  }

  deletePfe(pfe: any) {
    if (confirm(`Are you sure you want to delete PFE record for ${pfe.studentName}?`)) {
      this.sponsorService.deletePFE(pfe.id).subscribe({
        next: () => {
          this.snackBar.open('PFE deleted successfully', 'Close', { duration: 3000 });
          this.loadPFEs();
        },
        error: () => {
          this.snackBar.open('Failed to delete PFE', 'Close', { duration: 3000 });
        }
      });
    }
  }

  changeStatus(pfe: any, status: string) {
    this.sponsorService.changePFEStatus(pfe.id, status).subscribe({
      next: () => {
        this.snackBar.open(`PFE status updated to ${status}`, 'Close', { duration: 3000 });
        this.loadPFEs();
      },
      error: () => {
        this.snackBar.open('Failed to update PFE status', 'Close', { duration: 3000 });
      }
    });
  }
}
