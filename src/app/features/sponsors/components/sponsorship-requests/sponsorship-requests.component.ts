import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';
import { SponsorService } from '../../services/sponsor.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { RequestFormDialogComponent, RequestFormData } from '../request-form-dialog/request-form-dialog.component';

@Component({
  selector: 'app-sponsorship-requests',
  standalone: true,
  imports: [
    CommonModule, MatButtonModule, MatIconModule, MatDividerModule,
    MatTooltipModule, MatDialogModule, MatSnackBarModule, MatMenuModule
  ],
  templateUrl: './sponsorship-requests.component.html',
  styleUrls: ['./sponsorship-requests.component.scss']
})
export class SponsorshipRequestsComponent implements OnInit {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  requests: any[] = [];
  loading = signal(false);

  // Filter signals
  searchQuery = signal('');
  statusFilter = signal('');
  typeFilter = signal('');
  priorityFilter = signal('');

  stats: any = {
    totalRequests: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    totalRequestedValue: 0
  };

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    const params: any = {};
    if (this.statusFilter()) params.status = this.statusFilter();
    if (this.typeFilter()) params.type = this.typeFilter();
    if (this.priorityFilter()) params.priority = this.priorityFilter();
    if (this.searchQuery()) params.search = this.searchQuery();

    this.sponsorService.getRequests(params).subscribe({
      next: data => {
        this.requests = data;
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load requests', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
    this.sponsorService.getRequestStats().subscribe({
      next: data => this.stats = data,
      error: () => {}
    });
  }

  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
    this.loadData();
  }

  filterByStatus(status: string) {
    this.statusFilter.set(this.statusFilter() === status ? '' : status);
    this.loadData();
  }

  filterByType(type: string) {
    this.typeFilter.set(this.typeFilter() === type ? '' : type);
    this.loadData();
  }

  clearFilters() {
    this.statusFilter.set('');
    this.typeFilter.set('');
    this.priorityFilter.set('');
    this.searchQuery.set('');
    this.loadData();
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(RequestFormDialogComponent, {
      width: '600px',
      data: { mode: 'create' } as RequestFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  openEditDialog(request: any) {
    const dialogRef = this.dialog.open(RequestFormDialogComponent, {
      width: '600px',
      data: { mode: 'edit', request } as RequestFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  deleteRequest(request: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Request',
        message: `Are you sure you want to delete request "${request.id}"?`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.sponsorService.deleteRequest(request.id).subscribe({
          next: () => {
            this.snackBar.open('Request deleted', 'Close', { duration: 3000 });
            this.loadData();
          },
          error: () => this.snackBar.open('Delete failed', 'Close', { duration: 3000 })
        });
      }
    });
  }

  approveRequest(request: any) {
    const updated = { ...request, status: 'APPROVED' };
    this.sponsorService.updateRequest(request.id, updated).subscribe({
      next: () => {
        this.snackBar.open('Request approved!', 'Close', { duration: 3000 });
        this.loadData();
      },
      error: () => this.snackBar.open('Failed to approve', 'Close', { duration: 3000 })
    });
  }

  rejectRequest(request: any) {
    const updated = { ...request, status: 'REJECTED' };
    this.sponsorService.updateRequest(request.id, updated).subscribe({
      next: () => {
        this.snackBar.open('Request rejected', 'Close', { duration: 3000 });
        this.loadData();
      },
      error: () => this.snackBar.open('Failed to reject', 'Close', { duration: 3000 })
    });
  }

  getStatusClass(status: string): string {
    if (!status) return 'status-pending';
    switch (status.toUpperCase()) {
      case 'APPROVED': return 'status-approved';
      case 'REJECTED': return 'status-rejected';
      case 'UNDER_REVIEW': return 'status-review';
      default: return 'status-pending';
    }
  }

  getPriorityClass(priority: string): string {
    if (!priority) return '';
    switch (priority.toUpperCase()) {
      case 'HIGH': return 'priority-high';
      case 'MEDIUM': return 'priority-medium';
      case 'LOW': return 'priority-low';
      default: return '';
    }
  }

  getTypeIcon(type: string): string {
    if (!type) return 'help';
    switch (type.toUpperCase()) {
      case 'ATHLETE': return 'person';
      case 'CLUB': return 'groups';
      case 'EVENT': return 'emoji_events';
      default: return 'help';
    }
  }
}
