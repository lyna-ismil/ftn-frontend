import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';
import { SponsorService } from '../../services/sponsor.service';

@Component({
  selector: 'app-athlete-matching',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatCardModule, MatButtonModule, MatProgressBarModule, MatIconModule,
    MatSnackBarModule, MatSelectModule, MatFormFieldModule, MatInputModule, MatChipsModule
  ],
  templateUrl: './athlete-matching.component.html',
  styleUrls: ['./athlete-matching.component.scss']
})
export class AthleteMatchingComponent implements OnInit {
  private sponsorService = inject(SponsorService);
  private snackBar = inject(MatSnackBar);

  allMatches = signal<any[]>([]);
  sponsors = signal<any[]>([]);
  loading = signal(false);
  selectedSponsorId = signal<number | null>(null);
  searchQuery = signal('');

  filteredMatches = computed(() => {
    const q = this.searchQuery().toLowerCase();
    return this.allMatches().filter(m =>
      !q ||
      m.athleteName?.toLowerCase().includes(q) ||
      m.discipline?.toLowerCase().includes(q)
    );
  });

  ngOnInit() {
    this.loadSponsors();
    this.loadMatches();
  }

  loadSponsors() {
    this.sponsorService.getSponsors().subscribe({
      next: data => this.sponsors.set(data),
      error: () => {}
    });
  }

  loadMatches() {
    this.loading.set(true);
    const sponsorId = this.selectedSponsorId();
    const req$ = sponsorId
      ? this.sponsorService.getSmartSuggestions(sponsorId)
      : this.sponsorService.getMatches();

    req$.subscribe({
      next: data => { this.allMatches.set(data); this.loading.set(false); },
      error: () => {
        this.snackBar.open('Failed to load matches', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  onSponsorChange(sponsorId: number | null) {
    this.selectedSponsorId.set(sponsorId);
    this.loadMatches();
  }

  proposeMatch(id: number) {
    this.sponsorService.proposeMatch(id).subscribe({
      next: () => { this.snackBar.open('Match proposed!', 'Close', { duration: 3000 }); this.loadMatches(); },
      error: () => this.snackBar.open('Failed to propose match', 'Close', { duration: 3000 })
    });
  }

  dismissMatch(id: number) {
    this.sponsorService.dismissMatch(id).subscribe({
      next: () => { this.snackBar.open('Match dismissed', 'Close', { duration: 3000 }); this.loadMatches(); },
      error: () => this.snackBar.open('Failed to dismiss match', 'Close', { duration: 3000 })
    });
  }

  deleteMatch(id: number) {
    this.sponsorService.deleteMatch(id).subscribe({
      next: () => { this.snackBar.open('Match deleted', 'Close', { duration: 3000 }); this.loadMatches(); },
      error: () => this.snackBar.open('Failed to delete match', 'Close', { duration: 3000 })
    });
  }

  getScoreColor(score: number): string {
    if (score >= 90) return 'primary';
    if (score >= 75) return 'accent';
    return 'warn';
  }
}
