import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { SponsorProfilesComponent } from './components/sponsor-profiles/sponsor-profiles.component';
import { SponsorshipRequestsComponent } from './components/sponsorship-requests/sponsorship-requests.component';
import { AthleteMatchingComponent } from './components/athlete-matching/athlete-matching.component';
import { CompetitionSponsorshipComponent } from './components/competition-sponsorship/competition-sponsorship.component';
import { SponsorshipAnalyticsComponent } from './components/sponsorship-analytics/sponsorship-analytics.component';

@Component({
  selector: 'app-sponsors',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatIconModule,
    SponsorProfilesComponent,
    SponsorshipRequestsComponent,
    AthleteMatchingComponent,
    CompetitionSponsorshipComponent,
    SponsorshipAnalyticsComponent
  ],
  templateUrl: './sponsors.component.html',
  styleUrls: ['./sponsors.component.scss'],
})
export class SponsorsComponent {}
