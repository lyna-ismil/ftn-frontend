import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SponsorFeatures {
  sponsorId: string;
  tier: string;
  contractDurationMonths: number;
  totalValueTnd: number;
  numPreviousContracts: number;
  investmentTrendPct: number;
  availablePackages: number;
  packagesTaken: number;
  engagementRate: number;
  athletesSponsored: number;
  athleteTurnoverRate: number;
  competitionsPerYear: number;
  lastActivityDays: number;
  daysSinceStart: number;
  daysUntilEnd: number;
  status: string;
}

export interface ChurnPrediction {
  sponsorId: string;
  churnProbability: number;
  willChurn: boolean;
  riskLevel: string;
  expectedValueNextTnd: number;
  recommendation: string;
  topRiskFactors: string[];
  modelUsed: string;
}

export interface BatchPredictionRequest {
  sponsors: SponsorFeatures[];
}

export interface BatchPredictionResponse {
  predictions: ChurnPrediction[];
  totalAtRisk: number;
  totalValueAtRiskTnd: number;
}

export interface ModelMetrics {
  aucRoc: number;
  avgPrecision: number;
  precision: number;
  recall: number;
  f1Score: number;
  cvAucMean: number;
  trainingDate: string;
  datasetSize: number;
}

export interface FeatureImportanceItem {
  feature: string;
  importance: number;
}

export interface AtRiskSponsor {
  sponsorId: string;
  sponsorName: string;
  tier: string;
  churnProbability: number;
  riskLevel: string;
  daysUntilEnd: number;
  totalValueTnd: number;
  predictedValueLossTnd: number;
}

export interface HealthResponse {
  status: string;
  modelLoaded: boolean;
  modelType: string;
  version: string;
}

@Injectable({ providedIn: 'root' })
export class ChurnPredictionService {
  private baseUrl = 'http://localhost:8080/api/v1/churn';
  
  constructor(private http: HttpClient) {}
  
  getHealth(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>(`${this.baseUrl}/health`);
  }
  
  predict(features: SponsorFeatures): Observable<ChurnPrediction> {
    return this.http.post<ChurnPrediction>(`${this.baseUrl}/predict`, features);
  }
  
  predictBatch(request: BatchPredictionRequest): Observable<BatchPredictionResponse> {
    return this.http.post<BatchPredictionResponse>(`${this.baseUrl}/predict/batch`, request);
  }
  
  getMetrics(): Observable<ModelMetrics> {
    return this.http.get<ModelMetrics>(`${this.baseUrl}/metrics`);
  }
  
  getFeatureImportance(): Observable<FeatureImportanceItem[]> {
    return this.http.get<FeatureImportanceItem[]>(`${this.baseUrl}/feature-importance`);
  }
  
  getAtRiskSponsors(threshold: number = 0.3, tier?: string, status?: string): Observable<AtRiskSponsor[]> {
    let params = new HttpParams().set('threshold', threshold.toString());
    if (tier) params = params.set('tier', tier);
    if (status) params = params.set('status', status);
    return this.http.get<AtRiskSponsor[]>(`${this.baseUrl}/at-risk`, { params });
  }
  
  getSponsorRisk(sponsorId: string): Observable<ChurnPrediction> {
    return this.http.get<ChurnPrediction>(`${this.baseUrl}/sponsor/${sponsorId}/risk`);
  }
}
