import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
          <a routerLink="/dashboard" class="back-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back to Applications
          </a>
          <div *ngIf="application" class="action-buttons">
            <a [routerLink]="['/applications', getAppId(application), 'edit']" class="btn btn-outline">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              Edit
            </a>
            <button (click)="onDelete()" class="btn btn-danger-outline">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              Delete
            </button>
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
            <div class="company-badge">{{ application.companyName }}</div>
            <h1 class="job-title">{{ application.jobTitle }}</h1>
            <div class="meta-row">
              <span class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                {{ application.location }}
              </span>
              <span class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                Applied on {{ application.applicationDate | date: 'longDate' }}
              </span>
              <span class="badge" [ngClass]="getStatusBadgeClass(application.status)">
                {{ application.status }}
              </span>
            </div>
          </div>

          <div class="details-section" *ngIf="application.jobUrl">
            <h3>Job Listing URL</h3>
            <a [href]="application.jobUrl" target="_blank" rel="noopener" class="job-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              {{ application.jobUrl }}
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
  `,
  styles: [`
    :host {
      display: block;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      color: #111827;
      background-color: #F8FAFC;
      min-height: 100vh;
      padding: 24px;
    }
    .details-wrapper {
      max-width: 800px;
      margin: 0 auto;
    }
    .details-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 32px;
    }
    .details-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #64748B;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.2s;
    }
    .back-link:hover {
      color: #111827;
    }
    
    .action-buttons {
      display: flex;
      gap: 12px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 6px;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
      border: 1px solid transparent;
    }
    .btn-outline {
      background-color: #FFFFFF;
      border-color: #E2E8F0;
      color: #475569;
    }
    .btn-outline:hover {
      background-color: #F8FAFC;
      color: #111827;
    }
    .btn-danger-outline {
      background-color: #FFFFFF;
      border-color: #FECACA;
      color: #DC2626;
    }
    .btn-danger-outline:hover {
      background-color: #FEF2F2;
    }

    .details-header {
      padding-bottom: 24px;
      border-bottom: 1px solid #E2E8F0;
      margin-bottom: 24px;
    }
    .company-badge {
      display: inline-block;
      font-size: 13px;
      font-weight: 600;
      color: #475569;
      background: #F1F5F9;
      padding: 4px 10px;
      border-radius: 12px;
      margin-bottom: 12px;
    }
    .job-title {
      font-size: 28px;
      font-weight: 700;
      color: #111827;
      margin: 0 0 16px 0;
    }
    .meta-row {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }
    .meta-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #64748B;
      font-size: 14px;
    }
    
    .badge {
      display: inline-flex;
      padding: 4px 10px;
      border-radius: 4px;
      font-size: 13px;
      font-weight: 500;
    }
    .badge-applied { background: #EFF6FF; color: #2563EB; }
    .badge-interview { background: #FFFBEB; color: #D97706; }
    .badge-selected { background: #F0FDF4; color: #16A34A; }
    .badge-rejected { background: #FEF2F2; color: #DC2626; }

    .details-section {
      margin-bottom: 32px;
    }
    .details-section h3 {
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      margin: 0 0 12px 0;
    }
    .job-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #2563EB;
      text-decoration: none;
      font-size: 14px;
    }
    .job-link:hover {
      text-decoration: underline;
    }
    
    .notes-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 16px;
      font-size: 14px;
      line-height: 1.6;
      color: #334155;
      white-space: pre-wrap;
    }
    .notes-box p {
      margin: 0;
    }
    .text-muted {
      color: #94A3B8;
      font-style: italic;
    }

    .details-meta-footer {
      display: flex;
      justify-content: space-between;
      border-top: 1px solid #E2E8F0;
      padding-top: 24px;
      color: #94A3B8;
      font-size: 13px;
    }

    .state-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
    }
    .spinner-large {
      width: 40px;
      height: 40px;
      border: 3px solid #E2E8F0;
      border-top-color: #2563EB;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 16px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    
    .alert-error {
      background: #FEF2F2;
      color: #DC2626;
      border: 1px solid #FCA5A5;
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 24px;
    }
  `]
})
export class ApplicationDetailsComponent implements OnInit {
  application: JobApplication | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appService: ApplicationService,
    private cdr: ChangeDetectorRef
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
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Application not found or access denied.';
        this.isLoading = false;
        this.cdr.detectChanges();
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
