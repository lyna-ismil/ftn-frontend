import { Component, OnInit, OnChanges, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { EventFormDialogComponent, EventFormData } from '../event-form-dialog/event-form-dialog.component';

@Component({
  selector: 'app-competition-sponsorship',
  standalone: true,
  imports: [
    CommonModule, MatButtonModule, MatIconModule, MatDividerModule,
    MatTooltipModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './competition-sponsorship.component.html',
  styleUrls: ['./competition-sponsorship.component.scss']
})
export class CompetitionSponsorshipComponent implements OnInit, OnChanges {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @Input() sponsorId: number | null = null;
  @Input() sponsorName: string | null = null;

  events: any[] = [];
  loading = signal(false);

  ngOnInit() {
    this.loadData();
  }

  ngOnChanges() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    this.sponsorService.getEvents().subscribe({
      next: data => {
        if (this.sponsorName) {
          this.events = data.filter((event: any) => 
            event.packages && event.packages.some((pkg: any) => 
              pkg.sponsorName && pkg.sponsorName.toLowerCase() === this.sponsorName!.toLowerCase()
            )
          );
        } else {
          this.events = data;
        }
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load events', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(EventFormDialogComponent, {
      width: '600px',
      data: { mode: 'create' } as EventFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  openEditDialog(event: any) {
    const dialogRef = this.dialog.open(EventFormDialogComponent, {
      width: '600px',
      data: { mode: 'edit', event } as EventFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  deleteEvent(event: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Event',
        message: `Are you sure you want to delete "${event.name}"?`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.sponsorService.deleteEvent(event.id).subscribe({
          next: () => {
            this.snackBar.open('Event deleted', 'Close', { duration: 3000 });
            this.loadData();
          },
          error: () => this.snackBar.open('Delete failed', 'Close', { duration: 3000 })
        });
      }
    });
  }

  getPackageIcon(title: string): string {
    if (!title) return 'verified';
    if (title.includes('Title') || title.includes('Main')) return 'workspace_premium';
    if (title.includes('Gold')) return 'star';
    if (title.includes('Silver')) return 'military_tech';
    if (title.includes('Equipment')) return 'pool';
    if (title.includes('Media')) return 'campaign';
    return 'verified';
  }

  getPackageStatusClass(status: string): string {
    if (!status) return '';
    switch (status.toUpperCase()) {
      case 'AVAILABLE': return 'status-available';
      case 'RESERVED': return 'status-reserved';
      case 'TAKEN': return 'status-taken';
      default: return '';
    }
  }
}
