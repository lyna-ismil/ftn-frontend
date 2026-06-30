import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';

@Component({
  selector: 'app-sponsorship-analytics',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './sponsorship-analytics.component.html',
  styleUrls: ['./sponsorship-analytics.component.scss']
})
export class SponsorshipAnalyticsComponent implements OnInit {
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);

  loading = signal(true);
  
  stats: any = {
    totalSponsors: 0,
    activeSponsorships: 0,
    totalValue: 0,
    sponsoredAthletes: 0
  };

  revenueTrends: any[] = [];
  sponsorshipGrowth: any[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 3) this.loading.set(false);
    };

    this.sponsorService.getSponsorStats().subscribe({
      next: (data) => { this.stats = data; checkLoaded(); },
      error: () => { checkLoaded(); }
    });

    this.sponsorService.getRevenueTrends().subscribe({
      next: (data) => { this.revenueTrends = data; checkLoaded(); },
      error: () => { checkLoaded(); }
    });

    this.sponsorService.getSponsorshipGrowth().subscribe({
      next: (data) => { this.sponsorshipGrowth = data; checkLoaded(); },
      error: () => { checkLoaded(); }
    });
  }

  getRevenueMax(): number {
    if (!this.revenueTrends.length) return 100000;
    return Math.max(...this.revenueTrends.map(r => r.revenue)) * 1.1; // Add 10% headroom
  }

  getGrowthMax(): number {
    if (!this.sponsorshipGrowth.length) return 20;
    return Math.max(...this.sponsorshipGrowth.map(g => g.count)) * 1.2;
  }

  exportData(format: 'pdf' | 'excel') {
    this.snackBar.open(`Exporting report as ${format.toUpperCase()}...`, 'Close', { duration: 3000 });
    // In a real scenario, this would trigger a download via API
  }
}
