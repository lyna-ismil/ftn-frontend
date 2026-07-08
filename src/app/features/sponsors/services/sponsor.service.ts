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

  getAthletePool(filters?: any): Observable<any[]> {
    let httpParams = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
          httpParams = httpParams.set(key, filters[key]);
        }
      });
    }
    return this.http.get<any[]>(`${this.apiUrl}/matches/athletes`, { params: httpParams });
  }

  evaluateMatch(sponsorId: number, athleteId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/matches/evaluate`, { sponsorId, athleteId });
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

  getAthletes(): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:8080/api/athletes`);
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
  // ── Sponsor Events ────────────────────────────────────────────────

  getSponsorEvents(sponsorId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/profiles/${sponsorId}/events`);
  }

  evaluateEventSponsorship(sponsorId: number, data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/profiles/${sponsorId}/events/evaluate`, data);
  }

  matchEvent(sponsorId: number, data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/profiles/${sponsorId}/events`, data);
  }

  removeMatchedEvent(sponsorId: number, sponsorEventId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/profiles/${sponsorId}/events/${sponsorEventId}`);
  }

  // ── Sponsor Contracts ──────────────────────────────────────────────

  getContracts(sponsorId: number, status?: string, type?: string): Observable<any[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    if (type) params = params.set('type', type);
    return this.http.get<any[]>(`${this.apiUrl}/contracts/sponsor/${sponsorId}`, { params });
  }

  getContract(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/contracts/${id}`);
  }

  createContract(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contracts`, request);
  }

  updateContract(id: number, request: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/contracts/${id}`, request);
  }

  deleteContract(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/contracts/${id}`);
  }

  uploadContractDocument(id: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<any>(`${this.apiUrl}/contracts/${id}/document`, formData);
  }

  importContract(file: File, sponsorId?: number): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    if (sponsorId) formData.append('sponsorId', sponsorId.toString());
    return this.http.post<any>(`${this.apiUrl}/contracts/import`, formData);
  }

  analyzeContract(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contracts/${id}/analyze`, {});
  }

  changeContractStatus(id: number, status: string): Observable<any> {
    let params = new HttpParams().set('status', status);
    return this.http.patch<any>(`${this.apiUrl}/contracts/${id}/status`, {}, { params });
  }

  renewContract(id: number, request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contracts/${id}/renew`, request);
  }

  // ── Sponsor PFEs ──────────────────────────────────────────────────

  getPFEs(sponsorId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/pfe/sponsor/${sponsorId}`);
  }

  createPFE(pfe: any, createLinkedContract = false): Observable<any> {
    let params = new HttpParams().set('createLinkedContract', String(createLinkedContract));
    return this.http.post<any>(`${this.apiUrl}/pfe`, pfe, { params });
  }

  updatePFE(id: number, pfe: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/pfe/${id}`, pfe);
  }

  deletePFE(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/pfe/${id}`);
  }

  changePFEStatus(id: number, status: string): Observable<any> {
    let params = new HttpParams().set('status', status);
    return this.http.patch<any>(`${this.apiUrl}/pfe/${id}/status`, {}, { params });
  }
}
