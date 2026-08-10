import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ApplicationService } from '../../../core/services/application.service';
import { JobApplication, ApplicationStatus } from '../../../shared/models/application.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="dashboard-page">
      <!-- Header Banner & Summary Cards -->
      <div class="dashboard-header">
        <div class="header-text">
          <h1>Applications Dashboard</h1>
          <p>Keep track of your job search progress and status updates</p>
        </div>
        <a routerLink="/applications/new" class="btn btn-primary">
          <span class="icon">+</span> Add New Application
        </a>
      </div>

      <div class="stats-grid">
        <div class="stat-card" (click)="selectedStatusFilter = 'All'">
          <div class="stat-value">{{ applications.length }}</div>
          <div class="stat-label">Total Applications</div>
        </div>
        <div class="stat-card stat-applied" (click)="selectedStatusFilter = 'Applied'">
          <div class="stat-value">{{ getCountByStatus('Applied') }}</div>
          <div class="stat-label">Applied</div>
        </div>
        <div class="stat-card stat-interview" (click)="selectedStatusFilter = 'Interview'">
          <div class="stat-value">{{ getCountByStatus('Interview') }}</div>
          <div class="stat-label">Interview</div>
        </div>
        <div class="stat-card stat-selected" (click)="selectedStatusFilter = 'Selected'">
          <div class="stat-value">{{ getCountByStatus('Selected') }}</div>
          <div class="stat-label">Selected</div>
        </div>
        <div class="stat-card stat-rejected" (click)="selectedStatusFilter = 'Rejected'">
          <div class="stat-value">{{ getCountByStatus('Rejected') }}</div>
          <div class="stat-label">Rejected</div>
        </div>
      </div>

      <!-- Search & Filter Control Bar -->
      <div class="controls-bar">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            placeholder="Search by company or job title..."
            class="search-input"
          />
          <button *ngIf="searchQuery" (click)="searchQuery = ''" class="clear-search">✕</button>
        </div>

        <div class="filter-tabs">
          <button
            *ngFor="let status of statusOptions"
            [class.active]="selectedStatusFilter === status"
            (click)="selectedStatusFilter = status"
            class="tab-btn"
          >
            {{ status }}
          </button>
        </div>
      </div>

      <!-- Loading / Error / Empty States -->
      <div *ngIf="isLoading" class="state-container">
        <div class="spinner-large"></div>
        <p>Loading application data...</p>
      </div>

      <div *ngIf="errorMessage" class="alert alert-error">
        {{ errorMessage }}
      </div>

      <!-- Applications Table / Cards Grid -->
      <div *ngIf="!isLoading && filteredApplications.length > 0" class="table-card">
        <div class="table-responsive">
          <table class="app-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let app of filteredApplications">
                <td class="font-semibold">{{ app.companyName }}</td>
                <td>{{ app.jobTitle }}</td>
                <td><span class="location-tag">📍 {{ app.location }}</span></td>
                <td>
                  <span class="badge" [ngClass]="getStatusBadgeClass(app.status)">
                    {{ app.status }}
                  </span>
                </td>
                <td>{{ app.applicationDate | date: 'mediumDate' }}</td>
                <td class="text-right actions-cell">
                  <a [routerLink]="['/applications', getAppId(app)]" class="action-btn view-btn" title="View details">👁 View</a>
                  <a [routerLink]="['/applications', getAppId(app), 'edit']" class="action-btn edit-btn" title="Edit application">✏️ Edit</a>
                  <button (click)="onDelete(app)" class="action-btn delete-btn" title="Delete application">🗑️ Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && filteredApplications.length === 0" class="empty-state">
        <div class="empty-icon">📂</div>
        <h3>No Applications Found</h3>
        <p *ngIf="searchQuery || selectedStatusFilter !== 'All'">
          No records match your search query or filter. Try clearing your filters.
        </p>
        <p *ngIf="!searchQuery && selectedStatusFilter === 'All'">
          You haven't added any job applications yet. Click below to add your first job application!
        </p>
        <a routerLink="/applications/new" class="btn btn-primary mt-3">
          + Add First Application
        </a>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  applications: JobApplication[] = [];
  isLoading = true;
  errorMessage = '';
  searchQuery = '';
  selectedStatusFilter = 'All';

  statusOptions = ['All', 'Applied', 'Interview', 'Selected', 'Rejected'];

  constructor(
    private appService: ApplicationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.isLoading = true;
    this.appService.getApplications().subscribe({
      next: (res) => {
        this.applications = res.data || [];
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load applications. Please check API server connection.';
        this.isLoading = false;
      },
    });
  }

  get filteredApplications(): JobApplication[] {
    return this.applications.filter((app) => {
      const matchesSearch =
        app.companyName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        app.jobTitle.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchesStatus =
        this.selectedStatusFilter === 'All' || app.status === this.selectedStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  getCountByStatus(status: ApplicationStatus): number {
    return this.applications.filter((a) => a.status === status).length;
  }

  getAppId(app: JobApplication): string {
    return app._id || app.id || '';
  }

  getStatusBadgeClass(status: ApplicationStatus): string {
    switch (status) {
      case 'Applied':
        return 'badge-applied';
      case 'Interview':
        return 'badge-interview';
      case 'Selected':
        return 'badge-selected';
      case 'Rejected':
        return 'badge-rejected';
      default:
        return '';
    }
  }

  onDelete(app: JobApplication): void {
    const id = this.getAppId(app);
    if (!id) return;

    if (confirm(`Are you sure you want to delete application for ${app.companyName}?`)) {
      this.appService.deleteApplication(id).subscribe({
        next: () => {
          this.applications = this.applications.filter((a) => this.getAppId(a) !== id);
        },
        error: (err) => {
          alert('Failed to delete application: ' + (err.error?.message || 'Error occurred'));
        },
      });
    }
  }
}
