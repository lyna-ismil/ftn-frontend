import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { SponsorProfilesComponent } from './components/sponsor-profiles/sponsor-profiles.component';
import { ContractsTabComponent } from './components/contracts-tab/contracts-tab.component';
import { EventSponsorshipOpportunitiesComponent } from './components/event-sponsorship-opportunities/event-sponsorship-opportunities.component';
import { ChurnPredictionDashboardComponent } from './components/churn-prediction-dashboard/churn-prediction-dashboard.component';
import { AthletePoolComponent } from './components/athlete-pool/athlete-pool.component';
import { MatchEvaluationReportComponent } from './components/match-evaluation-report/match-evaluation-report.component';
import { SponsorService } from './services/sponsor.service';

@Component({
  selector: 'app-sponsors',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    SponsorProfilesComponent,
    ContractsTabComponent,
    EventSponsorshipOpportunitiesComponent,
    ChurnPredictionDashboardComponent,
    AthletePoolComponent,
    MatchEvaluationReportComponent
  ],
  templateUrl: './sponsors.component.html',
  styleUrls: ['./sponsors.component.scss'],
})
export class SponsorsComponent {
  viewMode = signal<'pool' | 'report'>('pool');
  selectedSponsorId = signal<number | null>(null);
  evaluationData = signal<any>(null);
  sponsors = signal<any[]>([]);
  isEvaluating = signal(false);

  constructor(private sponsorService: SponsorService) {
  }

  ngOnInit() {
    this.loadSponsors();
  }

  loadSponsors() {
    this.sponsorService.getSponsors().subscribe(s => this.sponsors.set(s));
  }

  setSelectedSponsorId(sponsorId: number | null) {
    this.selectedSponsorId.set(sponsorId);
  }

  get selectedSponsorName(): string | null {
    const id = this.selectedSponsorId();
    if (!id) return null;
    return this.sponsors().find(s => s.id === id)?.name || null;
  }

  onEvaluate(athleteId: number) {
    if (!this.selectedSponsorId()) {
      alert('Please select a sponsor from the dropdown before evaluating an athlete.');
      return;
    }
    this.isEvaluating.set(true);
    this.sponsorService.evaluateMatch(this.selectedSponsorId()!, athleteId).subscribe({
      next: (data) => {
        this.evaluationData.set(data);
        this.viewMode.set('report');
        this.isEvaluating.set(false);
      },
      error: (err) => {
        console.error('Evaluation failed', err);
        alert('Evaluation failed.');
        this.isEvaluating.set(false);
      }
    });
  }

  onBackToPool() {
    this.viewMode.set('pool');
    this.evaluationData.set(null);
  }
}
