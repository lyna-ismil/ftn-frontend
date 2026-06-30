import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AthleteService } from './services/athlete.service';

@Component({
  selector: 'app-athletes',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTabsModule,
    MatTableModule, MatDividerModule, MatChipsModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSnackBarModule
  ],
  templateUrl: './athletes.component.html',
  styleUrls: ['./athletes.component.scss']
})
export class AthletesComponent implements OnInit {
  private athleteService = inject(AthleteService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  loading = signal(true);
  
  athlete: any = null;
  licenses: any[] = [];
  rankings: any[] = [];
  registrations: any[] = [];
  results: any[] = [];

  profileForm = this.fb.group({
    fullName: ['', Validators.required],
    dateOfBirth: [''],
    gender: [''],
    nationality: [''],
    clubAffiliation: [''],
    contactPhone: ['']
  });

  resultColumns = ['eventName', 'recordTime', 'rankPosition', 'points'];
  registrationColumns = ['competitionEvent', 'eventsList', 'status', 'registrationDate'];

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading.set(true);
    this.athleteService.getProfile().subscribe({
      next: (profile) => {
        if (profile) {
          this.athlete = profile;
          this.profileForm.patchValue(profile);
          this.loadAthleteData(profile.id);
        } else {
          this.loading.set(false);
        }
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  loadAthleteData(athleteId: number) {
    this.athleteService.getLicenses(athleteId).subscribe(data => this.licenses = data);
    this.athleteService.getRankings(athleteId).subscribe(data => this.rankings = data);
    this.athleteService.getRegistrations(athleteId).subscribe(data => this.registrations = data);
    this.athleteService.getResults(athleteId).subscribe(data => {
      this.results = data;
      this.loading.set(false);
    });
  }

  updateProfile() {
    if (this.profileForm.invalid) return;
    this.loading.set(true);
    this.athleteService.updateProfile(this.profileForm.value).subscribe({
      next: (updated) => {
        this.athlete = updated;
        this.snackBar.open('Profile updated successfully', 'Close', { duration: 3000 });
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to update profile', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }
}
