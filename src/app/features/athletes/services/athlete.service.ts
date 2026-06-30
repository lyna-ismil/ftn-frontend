import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AthleteService {
  private apiUrl = 'http://localhost:8080/api/athletes';
  private http = inject(HttpClient);

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  updateProfile(profile: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, profile);
  }

  getLicenses(athleteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${athleteId}/licenses`);
  }

  getRankings(athleteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${athleteId}/rankings`);
  }

  getRegistrations(athleteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${athleteId}/registrations`);
  }

  getResults(athleteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${athleteId}/results`);
  }

  getNotifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/notifications`);
  }
}
