import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { SponsorFormDialogComponent, SponsorFormData } from '../sponsor-form-dialog/sponsor-form-dialog.component';

@Component({
  selector: 'app-sponsor-profiles',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatButtonModule, MatChipsModule,
    MatIconModule, MatDividerModule, MatTooltipModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './sponsor-profiles.component.html',
  styleUrls: ['./sponsor-profiles.component.scss']
})
export class SponsorProfilesComponent implements OnInit {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  private contactTooltipTimer: ReturnType<typeof setTimeout> | null = null;

  sponsors: any[] = [];
  loading = signal(false);
  activeContactSponsorId: number | string | null = null;
  activeContactEmail = '';
  contactCopied = false;
  stats: any = {
    totalSponsors: 0,
    activeSponsorships: 0,
    totalValue: 0,
    sponsoredAthletes: 0
  };

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    this.sponsorService.getSponsors().subscribe({
      next: data => {
        this.sponsors = data;
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load sponsors', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
    this.sponsorService.getSponsorStats().subscribe({
      next: data => this.stats = data,
      error: () => {}
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(SponsorFormDialogComponent, {
      width: '600px',
      data: { mode: 'create' } as SponsorFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  openEditDialog(sponsor: any) {
    const dialogRef = this.dialog.open(SponsorFormDialogComponent, {
      width: '600px',
      data: { mode: 'edit', sponsor } as SponsorFormData
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  deleteSponsor(sponsor: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Sponsor',
        message: `Are you sure you want to delete "${sponsor.name}"?`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.sponsorService.deleteSponsor(sponsor.id).subscribe({
          next: () => {
            this.snackBar.open('Sponsor deleted', 'Close', { duration: 3000 });
            this.loadData();
          },
          error: () => this.snackBar.open('Delete failed', 'Close', { duration: 3000 })
        });
      }
    });
  }

  async showContactEmail(sponsor: any) {
    const email = sponsor?.contactEmail;
    if (!email) {
      this.snackBar.open('No contact email available for this sponsor', 'Close', { duration: 3000 });
      return;
    }

    this.activateContactTooltip(sponsor, email, true);
    await this.copyToClipboard(email);
  }

  private activateContactTooltip(sponsor: any, email: string, copied: boolean) {
    this.clearContactTooltipTimer();
    this.activeContactSponsorId = sponsor?.id ?? sponsor?.name ?? email;
    this.activeContactEmail = email;
    this.contactCopied = copied;

    this.contactTooltipTimer = setTimeout(() => this.hideContactTooltip(), copied ? 2200 : 3500);
  }

  hideContactTooltip() {
    this.clearContactTooltipTimer();
    this.activeContactSponsorId = null;
    this.activeContactEmail = '';
    this.contactCopied = false;
  }

  private clearContactTooltipTimer() {
    if (this.contactTooltipTimer) {
      clearTimeout(this.contactTooltipTimer);
      this.contactTooltipTimer = null;
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.activeContactSponsorId) return;

    const target = event.target as HTMLElement | null;
    if (!target) {
      this.hideContactTooltip();
      return;
    }

    if (target.closest('.contact-tooltip-container')) return;
    this.hideContactTooltip();
  }

  private async copyToClipboard(value: string) {
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        this.contactCopied = true;
        return;
      } catch {
        this.fallbackCopy(value);
        return;
      }
      return;
    }

    this.fallbackCopy(value);
  }

  private fallbackCopy(value: string) {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);

    this.contactCopied = copied;
  }

  getTierIcon(tier: string): string {
    if (!tier) return 'verified';
    switch (tier.toUpperCase()) {
      case 'PLATINUM': return 'workspace_premium';
      case 'GOLD': return 'star';
      case 'SILVER': return 'military_tech';
      default: return 'verified';
    }
  }

  getStatusClass(status: string): string {
    if (!status) return '';
    switch (status.toUpperCase()) {
      case 'ACTIVE': return 'status-active';
      case 'EXPIRING_SOON': return 'status-warning';
      case 'INACTIVE': return 'status-inactive';
      default: return '';
    }
  }
}
