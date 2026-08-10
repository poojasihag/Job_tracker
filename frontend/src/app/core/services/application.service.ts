import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  JobApplication,
  ApplicationResponse,
  ApplicationListResponse,
} from '../../shared/models/application.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  private apiUrl = 'http://localhost:5000/api/applications';

  constructor(private http: HttpClient) {}

  getApplications(): Observable<ApplicationListResponse> {
    return this.http.get<ApplicationListResponse>(this.apiUrl);
  }

  getApplicationById(id: string): Observable<ApplicationResponse> {
    return this.http.get<ApplicationResponse>(`${this.apiUrl}/${id}`);
  }

  createApplication(data: Partial<JobApplication>): Observable<ApplicationResponse> {
    return this.http.post<ApplicationResponse>(this.apiUrl, data);
  }

  updateApplication(id: string, data: Partial<JobApplication>): Observable<ApplicationResponse> {
    return this.http.put<ApplicationResponse>(`${this.apiUrl}/${id}`, data);
  }

  deleteApplication(id: string): Observable<{ message: string; data: { id: string } }> {
    return this.http.delete<{ message: string; data: { id: string } }>(`${this.apiUrl}/${id}`);
  }
}
