import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CompetitionSponsorshipComponent } from '../sponsors/components/competition-sponsorship/competition-sponsorship.component';

@Component({
  selector: 'app-competitions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, CompetitionSponsorshipComponent],
  template: `
    <div class="feature-container">
      <h1>Competitions Management</h1>
      <p>Manage swimming competitions, events, and schedules globally.</p>
      <mat-card class="transparent-card">
        <mat-card-content>
          <app-competition-sponsorship [sponsorId]="null"></app-competition-sponsorship>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .feature-container {
      h1 {
        font-size: 28px;
        font-weight: 700;
        color: #1A1A1A;
        margin-bottom: 8px;
      }
      p {
        color: #666666;
        font-size: 16px;
        margin-bottom: 24px;
      }
      .transparent-card {
        background: transparent;
        box-shadow: none;
        padding: 0;
      }
      .transparent-card mat-card-content {
        padding: 0;
      }
    }
  `],
})
export class CompetitionsComponent {}
