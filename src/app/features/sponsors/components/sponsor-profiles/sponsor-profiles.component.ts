import { Component, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { SponsorService } from '../../services/sponsor.service';
import { ChurnPredictionService, ChurnPrediction } from '../../services/churn-prediction.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { SponsorFormDialogComponent, SponsorFormData } from '../sponsor-form-dialog/sponsor-form-dialog.component';
import { SponsorRiskDialogComponent } from '../sponsor-risk-dialog/sponsor-risk-dialog.component';

type SponsorStatusFilter = 'ALL' | 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED';
type SponsorSortOption = 'NAME_AZ' | 'VALUE_DESC' | 'CONTRACTS_DESC' | 'ATHLETES_DESC';

@Component({
  selector: 'app-sponsor-profiles',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatButtonModule, MatChipsModule,
    MatIconModule, MatDividerModule, MatTooltipModule, MatDialogModule, MatSnackBarModule,
    MatProgressBarModule, MatMenuModule, MatFormFieldModule, MatInputModule, MatSelectModule
  ],
  templateUrl: './sponsor-profiles.component.html',
  styleUrls: ['./sponsor-profiles.component.scss']
})
export class SponsorProfilesComponent implements OnInit, OnChanges {
  private sponsorService = inject(SponsorService);
  private churnService = inject(ChurnPredictionService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  private contactTooltipTimer: ReturnType<typeof setTimeout> | null = null;

  @Input() selectedSponsorId: number | null = null;
  @Output() selectedSponsorIdChange = new EventEmitter<number | null>();

  sponsors = signal<any[]>([]);
  loading = signal(false);
  activeContactSponsorId: number | string | null = null;
  activeContactEmail = '';
  contactCopied = false;
  
  stats = signal<any>({
    totalSponsors: 0,
    activeSponsorships: 0,
    totalValue: 0,
    sponsoredAthletes: 0,
    activeContractsCount: 0
  });

  selectedSponsor = signal<any | null>(null);
  sponsorRisk = signal<ChurnPrediction | null>(null);
  searchTerm = signal('');
  selectedTiers = signal<string[]>([]);
  selectedStatus = signal<SponsorStatusFilter>('ALL');
  sortBy = signal<SponsorSortOption>('NAME_AZ');

  filteredSponsors = computed(() => {
    let items = [...this.sponsors()];
    const search = this.searchTerm().trim().toLowerCase();

    if (search) {
      items = items.filter(sponsor => String(sponsor.name || '').toLowerCase().includes(search));
    }

    const tiers = this.selectedTiers();
    if (tiers.length) {
      items = items.filter(sponsor => tiers.includes(this.normalizeTier(sponsor.tier)));
    }

    const status = this.selectedStatus();
    if (status !== 'ALL') {
      items = items.filter(sponsor => this.normalizeStatus(sponsor.status) === status);
    }

    items.sort((left, right) => this.compareSponsors(left, right));
    return items;
  });

  hasActiveFilters = computed(() => {
    return !!this.searchTerm().trim() || this.selectedTiers().length > 0 || this.selectedStatus() !== 'ALL' || this.sortBy() !== 'NAME_AZ';
  });

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedSponsorId'] && !changes['selectedSponsorId'].firstChange) {
      const matchedSponsor = this.sponsors().find(sponsor => sponsor.id === this.selectedSponsorId) || null;
      if (matchedSponsor?.id !== this.selectedSponsor()?.id) {
        this.updateSelectedSponsor(matchedSponsor);
      }
    }
  }

  selectSponsor(sponsor: any) {
    this.updateSelectedSponsor(sponsor);
    this.selectedSponsorIdChange.emit(sponsor?.id ?? null);
  }

  private updateSelectedSponsor(sponsor: any) {
    this.selectedSponsor.set(sponsor);
    this.sponsorRisk.set(null);
    if (sponsor) {
      this.churnService.getSponsorRisk(sponsor.id.toString()).subscribe({
        next: (risk) => this.sponsorRisk.set(risk),
        error: () => {}
      });
    }
  }

  getRiskColor(level: string | undefined): string {
    if (!level) return 'primary';
    switch (level.toUpperCase()) {
      case 'CRITICAL': return 'warn';
      case 'HIGH': return 'accent';
      case 'MEDIUM': return 'primary';
      case 'LOW': return 'primary';
      default: return 'primary';
    }
  }

  openFullRiskDialog() {
    const risk = this.sponsorRisk();
    if (risk) {
      this.dialog.open(SponsorRiskDialogComponent, {
        width: '600px',
        data: { sponsorId: risk.sponsorId }
      });
    }
  }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    this.sponsorService.getSponsors().subscribe({
      next: data => {
        this.sponsors.set(data);
        if (this.selectedSponsorId) {
          const selected = data.find(sponsor => sponsor.id === this.selectedSponsorId) || null;
          this.selectedSponsor.set(selected);
        }
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load sponsors', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
    this.sponsorService.getSponsorStats().subscribe({
      next: data => this.stats.set(data),
      error: () => {}
    });
  }

  clearFilters() {
    this.searchTerm.set('');
    this.selectedTiers.set([]);
    this.selectedStatus.set('ALL');
    this.sortBy.set('NAME_AZ');
  }

  isSponsorActive(sponsor: any): boolean {
    return this.normalizeStatus(sponsor?.status) === 'ACTIVE';
  }

  isSponsorExpiringSoon(sponsor: any): boolean {
    return this.normalizeStatus(sponsor?.status) === 'EXPIRING_SOON';
  }

  private compareSponsors(left: any, right: any): number {
    switch (this.sortBy()) {
      case 'VALUE_DESC':
        return this.getNumericValue(right.totalValue) - this.getNumericValue(left.totalValue);
      case 'CONTRACTS_DESC':
        return this.getNumericValue(right.activeContractsCount ?? right.activeContracts) - this.getNumericValue(left.activeContractsCount ?? left.activeContracts);
      case 'ATHLETES_DESC':
        return this.getNumericValue(right.athletesCount) - this.getNumericValue(left.athletesCount);
      case 'NAME_AZ':
      default:
        return String(left?.name || '').localeCompare(String(right?.name || ''));
    }
  }

  private normalizeTier(tier: string | undefined): string {
    return String(tier || '').toUpperCase().replace(/\s+PARTNER$/, '');
  }

  private normalizeStatus(status: string | undefined): string {
    return String(status || '').toUpperCase().replace(/\s+/g, '_');
  }

  private getNumericValue(value: any): number {
    return Number(value || 0);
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
