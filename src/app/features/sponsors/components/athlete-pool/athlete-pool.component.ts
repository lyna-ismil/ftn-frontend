import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { FormsModule } from '@angular/forms';
import { SponsorService } from '../../services/sponsor.service';

@Component({
  selector: 'app-athlete-pool',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatSliderModule,
    FormsModule
  ],
  templateUrl: './athlete-pool.component.html',
  styleUrls: ['./athlete-pool.component.scss']
})
export class AthletePoolComponent implements OnInit {
  @Output() evaluateClick = new EventEmitter<number>();
  
  athletes = signal<any[]>([]);
  loading = signal<boolean>(false);

  filters = {
    discipline: '',
    ageMin: null,
    ageMax: null,
    rankMax: null,
    gender: '',
    club: ''
  };

  sortOption = 'rank'; // rank, points, age

  constructor(private sponsorService: SponsorService) {}

  ngOnInit() {
    this.loadAthletes();
  }

  loadAthletes() {
    this.loading.set(true);
    this.sponsorService.getAthletePool(this.filters).subscribe({
      next: (data) => {
        this.athletes.set(this.sortAthletes(data));
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load athletes', err);
        this.loading.set(false);
      }
    });
  }

  sortAthletes(data: any[]): any[] {
    return data.sort((a, b) => {
      if (this.sortOption === 'rank') {
        const rankA = a.currentRank || 999;
        const rankB = b.currentRank || 999;
        return rankA - rankB;
      }
      if (this.sortOption === 'points') {
        const pA = a.finaPoints || 0;
        const pB = b.finaPoints || 0;
        return pB - pA; // Descending
      }
      if (this.sortOption === 'age') {
        const ageA = a.age || 999;
        const ageB = b.age || 999;
        return ageA - ageB;
      }
      return 0;
    });
  }

  applyFilters() {
    this.loadAthletes();
  }

  clearFilters() {
    this.filters = { discipline: '', ageMin: null, ageMax: null, rankMax: null, gender: '', club: '' };
    this.loadAthletes();
  }

  onSortChange() {
    this.athletes.set(this.sortAthletes([...this.athletes()]));
  }

  evaluate(athleteId: number) {
    this.evaluateClick.emit(athleteId);
  }
}
