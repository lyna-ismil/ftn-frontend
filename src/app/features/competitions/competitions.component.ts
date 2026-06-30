import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-competitions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="feature-container">
      <h1>Competitions Management</h1>
      <p>Manage swimming competitions, events, and schedules.</p>
      <mat-card>
        <mat-card-content>
          <p>Coming soon - Competitions management interface</p>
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
    }
  `],
})
export class CompetitionsComponent {}
