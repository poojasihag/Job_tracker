import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApplicationService } from '../../../core/services/application.service';
import { JobApplication, ApplicationStatus } from '../../../shared/models/application.model';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="details-wrapper">
      <div class="details-card">
        <div class="details-top">
          <a routerLink="/dashboard" class="back-link">← Back to Dashboard</a>
          <div *ngIf="application" class="action-buttons">
            <a [routerLink]="['/applications', getAppId(application), 'edit']" class="btn btn-outline">✏️ Edit</a>
            <button (click)="onDelete()" class="btn btn-danger">🗑️ Delete</button>
          </div>
        </div>

        <div *ngIf="isLoading" class="state-container">
          <div class="spinner-large"></div>
          <p>Loading application details...</p>
        </div>

        <div *ngIf="errorMessage" class="alert alert-error">
          {{ errorMessage }}
        </div>

        <div *ngIf="!isLoading && application" class="details-body">
          <div class="details-header">
            <div class="company-badge">🏢 {{ application.companyName }}</div>
            <h1 class="job-title">{{ application.jobTitle }}</h1>
            <div class="meta-row">
              <span class="meta-item">📍 {{ application.location }}</span>
              <span class="meta-item">📅 Applied on {{ application.applicationDate | date: 'longDate' }}</span>
              <span class="badge" [ngClass]="getStatusBadgeClass(application.status)">
                {{ application.status }}
              </span>
            </div>
          </div>

          <div class="details-section" *ngIf="application.jobUrl">
            <h3>Job Listing URL</h3>
            <a [href]="application.jobUrl" target="_blank" rel="noopener" class="job-link">
              🔗 {{ application.jobUrl }} ↗
            </a>
          </div>

          <div class="details-section">
            <h3>Notes & Details</h3>
            <div class="notes-box">
              <p *ngIf="application.notes">{{ application.notes }}</p>
              <p *ngIf="!application.notes" class="text-muted">No notes added for this application.</p>
            </div>
          </div>

          <div class="details-meta-footer">
            <span>Created: {{ application.createdAt | date: 'medium' }}</span>
            <span>Last Updated: {{ application.updatedAt | date: 'medium' }}</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ApplicationDetailsComponent implements OnInit {
  application: JobApplication | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appService: ApplicationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadApplication(id);
    } else {
      this.errorMessage = 'Invalid application ID';
      this.isLoading = false;
    }
  }

  loadApplication(id: string): void {
    this.isLoading = true;
    this.appService.getApplicationById(id).subscribe({
      next: (res) => {
        this.application = res.data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Application not found or access denied.';
        this.isLoading = false;
      },
    });
  }

  getAppId(app: JobApplication): string {
    return app._id || app.id || '';
  }

  getStatusBadgeClass(status: ApplicationStatus): string {
    switch (status) {
      case 'Applied': return 'badge-applied';
      case 'Interview': return 'badge-interview';
      case 'Selected': return 'badge-selected';
      case 'Rejected': return 'badge-rejected';
      default: return '';
    }
  }

  onDelete(): void {
    if (!this.application) return;
    const id = this.getAppId(this.application);
    if (confirm(`Are you sure you want to delete the application for ${this.application.companyName}?`)) {
      this.appService.deleteApplication(id).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          alert('Failed to delete application: ' + (err.error?.message || 'Error occurred'));
        },
      });
    }
  }
}
