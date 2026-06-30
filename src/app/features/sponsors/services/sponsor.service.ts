import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SponsorService {
  private apiUrl = 'http://localhost:8080/api/sponsors';

  constructor(private http: HttpClient) {}

  // ── Sponsor Profiles ──────────────────────────────────────────────

  getSponsors(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/profiles`);
  }

  getSponsorStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profiles/stats`);
  }

  getRevenueTrends(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/profiles/analytics/revenue-trends`);
  }

  getSponsorshipGrowth(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/profiles/analytics/growth`);
  }

  createSponsor(dto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/profiles`, dto);
  }

  updateSponsor(id: number, dto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/profiles/${id}`, dto);
  }

  deleteSponsor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/profiles/${id}`);
  }

  // ── Sponsorship Requests ──────────────────────────────────────────

  getRequests(params?: any): Observable<any[]> {
    let httpParams = new HttpParams();
    if (params) {
      if (params.status) httpParams = httpParams.set('status', params.status);
      if (params.type) httpParams = httpParams.set('type', params.type);
      if (params.priority) httpParams = httpParams.set('priority', params.priority);
      if (params.search) httpParams = httpParams.set('search', params.search);
    }
    return this.http.get<any[]>(`${this.apiUrl}/requests`, { params: httpParams });
  }

  getRequestStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/requests/stats`);
  }

  createRequest(dto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/requests`, dto);
  }

  updateRequest(id: string, dto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/requests/${id}`, dto);
  }

  deleteRequest(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/requests/${id}`);
  }

  // ── Athlete Matching ──────────────────────────────────────────────

  getMatches(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/matches`);
  }

  getSmartSuggestions(sponsorId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/matches/smart-suggestions`, { params: { sponsorId } });
  }

  proposeMatch(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/matches/${id}/propose`, {});
  }

  dismissMatch(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/matches/${id}/dismiss`, {});
  }

  deleteMatch(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/matches/${id}`);
  }

  // ── Competition Events ────────────────────────────────────────────

  getEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/events`);
  }

  createEvent(dto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/events`, dto);
  }

  updateEvent(id: number, dto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/events/${id}`, dto);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/events/${id}`);
  }

  // ── Packages (within Events) ──────────────────────────────────────

  addPackage(eventId: number, dto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/events/${eventId}/packages`, dto);
  }

  updatePackage(eventId: number, packageId: number, dto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/events/${eventId}/packages/${packageId}`, dto);
  }

  deletePackage(eventId: number, packageId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/events/${eventId}/packages/${packageId}`);
  }
}
