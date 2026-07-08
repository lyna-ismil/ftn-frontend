import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { SponsorService } from '../../services/sponsor.service';
import { MatchEventDialogComponent } from '../match-event-dialog/match-event-dialog.component';
import { EventDetailsDialogComponent } from '../event-details-dialog/event-details-dialog.component';

@Component({
  selector: 'app-event-sponsorship-opportunities',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatButtonModule, MatIconModule, MatDividerModule,
    MatDialogModule, MatSnackBarModule, MatExpansionModule, MatFormFieldModule, MatSelectModule
  ],
  templateUrl: './event-sponsorship-opportunities.component.html',
  styleUrls: ['./event-sponsorship-opportunities.component.scss']
})
export class EventSponsorshipOpportunitiesComponent implements OnInit, OnChanges {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @Input() sponsorId: number | null = null;
  @Input() sponsorName: string | null = null;
  @Input() sponsors: any[] = [];
  @Output() sponsorIdChange = new EventEmitter<number | null>();

  selectedSponsorId: number | null = null;
  sponsorEvents = signal<any[]>([]);
  allEvents = signal<any[]>([]);
  loading = signal(false);
  browseAllEvents = signal(false);

  displayedEvents = computed(() => {
    if (this.browseAllEvents()) {
      return this.allEvents();
    }
    return this.sponsorEvents();
  });

  ngOnInit() {
    this.loadData();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['sponsorId']) {
      this.selectedSponsorId = this.sponsorId;
    }
    this.loadData();
  }

  onSponsorSelectionChange(sponsorId: number | null) {
    this.selectedSponsorId = sponsorId;
    this.sponsorId = sponsorId;
    this.sponsorIdChange.emit(sponsorId);
    this.browseAllEvents.set(false);
    this.loadData();
  }

  toggleBrowseAllEvents() {
    this.browseAllEvents.update(value => !value);
    this.loadData();
  }

  getSelectedSponsorName(): string | null {
    const sponsorId = this.selectedSponsorId ?? this.sponsorId;
    if (!sponsorId) {
      return this.sponsorName;
    }

    const matchedSponsor = this.sponsors.find(sponsor => sponsor.id === sponsorId);
    return matchedSponsor?.name || this.sponsorName;
  }

  loadData() {
    this.loading.set(true);
    if (this.browseAllEvents()) {
      this.sponsorService.getEvents().subscribe({
        next: data => {
          this.allEvents.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.snackBar.open('Failed to load events', 'Close', { duration: 3000 });
          this.loading.set(false);
        }
      });
      return;
    }

    const sponsorId = this.selectedSponsorId ?? this.sponsorId;
    if (!sponsorId) {
      this.sponsorEvents.set([]);
      this.loading.set(false);
      return;
    }

    this.sponsorService.getSponsorEvents(sponsorId).subscribe({
      next: data => {
        this.sponsorEvents.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load matched events', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  openMatchDialog() {
    const sponsorId = this.selectedSponsorId ?? this.sponsorId;
    if (!sponsorId) return;

    const dialogRef = this.dialog.open(MatchEventDialogComponent, {
      width: '600px',
      data: { sponsorId, sponsorName: this.getSelectedSponsorName() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  removeEvent(sponsorEventId: number) {
    const sponsorId = this.selectedSponsorId ?? this.sponsorId;
    if (!sponsorId) return;
    
    if (confirm('Are you sure you want to remove this event from the sponsor?')) {
      this.sponsorService.removeMatchedEvent(sponsorId, sponsorEventId).subscribe({
        next: () => {
          this.snackBar.open('Event removed successfully', 'Close', { duration: 3000 });
          this.loadData();
        },
        error: () => {
          this.snackBar.open('Failed to remove event', 'Close', { duration: 3000 });
        }
      });
    }
  }

  viewDetails(eventData: any) {
    // Normalize both SponsorEventDTO (sponsor-specific) and CompetitionEventDTO (browse-all)
    // into a unified shape that EventDetailsDialogComponent understands.
    const normalizedData = this.browseAllEvents()
      ? {
          eventName: eventData.name,
          eventDate: eventData.eventDate || 'N/A',
          location: eventData.location || 'N/A',
          packageType: eventData.packages?.length
            ? eventData.packages.map((p: any) => p.title).join(', ')
            : 'N/A',
          sponsorshipAmount: eventData.revenueTarget ?? null,
          status: 'OPEN',
          description: eventData.audience ? `Audience: ${eventData.audience}` : null,
          benefits: eventData.streaming ? 'Live Streaming Available' : null
        }
      : eventData;

    this.dialog.open(EventDetailsDialogComponent, {
      width: '560px',
      data: normalizedData
    });
  }

  getAiBadgeClass(recommendation: string): string {
    if (!recommendation) return 'badge-neutral';
    switch (recommendation.toUpperCase()) {
      case 'STRONG_MATCH': return 'badge-strong';
      case 'GOOD_MATCH': return 'badge-good';
      case 'NEUTRAL': return 'badge-neutral';
      case 'WEAK_MATCH': return 'badge-weak';
      case 'NOT_RECOMMENDED': return 'badge-poor';
      default: return 'badge-neutral';
    }
  }

  formatRecommendation(rec: string): string {
    if (!rec) return 'N/A';
    return rec.replace(/_/g, ' ');
  }
}
