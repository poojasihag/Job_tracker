import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
          <h1>Applications</h1>
          <p>Track and manage your job applications in one place.</p>
        </div>
        <a routerLink="/applications/new" class="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Add Application
        </a>
      </div>

      <div class="stats-grid">
        <div class="stat-card" (click)="selectedStatusFilter = 'All'">
          <div class="stat-value text-neutral">{{ applications.length }}</div>
          <div class="stat-label">Total</div>
        </div>
        <div class="stat-card stat-applied" (click)="selectedStatusFilter = 'Applied'">
          <div class="stat-value text-blue">{{ getCountByStatus('Applied') }}</div>
          <div class="stat-label">Applied</div>
        </div>
        <div class="stat-card stat-interview" (click)="selectedStatusFilter = 'Interview'">
          <div class="stat-value text-amber">{{ getCountByStatus('Interview') }}</div>
          <div class="stat-label">Interview</div>
        </div>
        <div class="stat-card stat-selected" (click)="selectedStatusFilter = 'Selected'">
          <div class="stat-value text-green">{{ getCountByStatus('Selected') }}</div>
          <div class="stat-label">Selected</div>
        </div>
        <div class="stat-card stat-rejected" (click)="selectedStatusFilter = 'Rejected'">
          <div class="stat-value text-red">{{ getCountByStatus('Rejected') }}</div>
          <div class="stat-label">Rejected</div>
        </div>
      </div>

      <!-- Search & Filter Control Bar -->
      <div class="controls-bar">
        <div class="search-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="search-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            placeholder="Search by company or job title..."
            class="search-input"
          />
          <button *ngIf="searchQuery" (click)="searchQuery = ''" class="clear-search">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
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
                <td>
                  <span class="location-tag">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="location-icon"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    {{ app.location }}
                  </span>
                </td>
                <td>
                  <span class="badge" [ngClass]="getStatusBadgeClass(app.status)">
                    {{ app.status }}
                  </span>
                </td>
                <td>{{ app.applicationDate | date: 'mediumDate' }}</td>
                <td class="text-right actions-cell">
                  <a [routerLink]="['/applications', getAppId(app)]" class="action-btn view-btn" title="View details">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  </a>
                  <a [routerLink]="['/applications', getAppId(app), 'edit']" class="action-btn edit-btn" title="Edit application">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </a>
                  <button (click)="onDelete(app)" class="action-btn delete-btn" title="Delete application">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && filteredApplications.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
        </div>
        <h3>No Applications Found</h3>
        <p *ngIf="searchQuery || selectedStatusFilter !== 'All'">
          No records match your search query or filter. Try clearing your filters.
        </p>
        <p *ngIf="!searchQuery && selectedStatusFilter === 'All'">
          You haven't added any job applications yet. Click below to add your first job application!
        </p>
        <a routerLink="/applications/new" class="btn btn-primary mt-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Add First Application
        </a>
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
    .dashboard-page {
      max-width: 1200px;
      margin: 0 auto;
    }
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .header-text h1 {
      font-size: 28px;
      font-weight: 700;
      color: #111827;
      margin: 0 0 4px 0;
    }
    .header-text p {
      color: #64748B;
      margin: 0;
      font-size: 14px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 6px;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
      border: 1px solid transparent;
    }
    .btn-primary {
      background-color: #2563EB;
      color: #FFFFFF;
    }
    .btn-primary:hover {
      background-color: #1D4ED8;
    }
    .stats-grid {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
      overflow-x: auto;
    }
    .stat-card {
      flex: 1;
      min-width: 150px;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 16px;
      cursor: pointer;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .stat-card:hover {
      border-color: #CBD5E1;
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
    }
    .stat-value {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 4px;
    }
    .stat-label {
      color: #64748B;
      font-size: 13px;
      font-weight: 500;
    }
    .text-neutral { color: #111827; }
    .text-blue { color: #2563EB; }
    .text-amber { color: #D97706; }
    .text-green { color: #16A34A; }
    .text-red { color: #DC2626; }
    
    .controls-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      gap: 16px;
      flex-wrap: wrap;
    }
    .search-box {
      position: relative;
      flex: 1;
      max-width: 320px;
    }
    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #94A3B8;
    }
    .search-input {
      width: 100%;
      padding: 8px 32px;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      font-size: 14px;
      color: #111827;
      outline: none;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    .search-input:focus {
      border-color: #2563EB;
    }
    .clear-search {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #94A3B8;
      cursor: pointer;
      padding: 4px;
      display: flex;
    }
    .clear-search:hover { color: #64748B; }
    
    .filter-tabs {
      display: flex;
      background: #F1F5F9;
      padding: 4px;
      border-radius: 6px;
      gap: 4px;
    }
    .tab-btn {
      padding: 6px 12px;
      border: none;
      background: transparent;
      border-radius: 4px;
      font-size: 13px;
      font-weight: 500;
      color: #64748B;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn:hover {
      color: #111827;
    }
    .tab-btn.active {
      background: #FFFFFF;
      color: #2563EB;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }

    .table-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      overflow: hidden;
    }
    .table-responsive {
      overflow-x: auto;
    }
    .app-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }
    .app-table th {
      background: #F8FAFC;
      padding: 12px 16px;
      font-size: 12px;
      font-weight: 600;
      color: #64748B;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-bottom: 1px solid #E2E8F0;
    }
    .app-table td {
      padding: 16px;
      border-bottom: 1px solid #E2E8F0;
      font-size: 14px;
      color: #111827;
    }
    .app-table tbody tr:last-child td {
      border-bottom: none;
    }
    .app-table tbody tr:hover {
      background: #F8FAFC;
    }
    .font-semibold {
      font-weight: 600;
    }
    .location-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #64748B;
    }
    .location-icon {
      color: #94A3B8;
    }
    
    .badge {
      display: inline-flex;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }
    .badge-applied { background: #EFF6FF; color: #2563EB; }
    .badge-interview { background: #FFFBEB; color: #D97706; }
    .badge-selected { background: #F0FDF4; color: #16A34A; }
    .badge-rejected { background: #FEF2F2; color: #DC2626; }

    .actions-cell {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: none;
      background: transparent;
      color: #94A3B8;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .action-btn:hover {
      background: #F1F5F9;
      color: #111827;
    }
    .action-btn.delete-btn:hover {
      background: #FEF2F2;
      color: #DC2626;
    }

    .state-container, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      text-align: center;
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
    
    .empty-icon {
      color: #94A3B8;
      margin-bottom: 16px;
    }
    .empty-state h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 8px 0;
    }
    .empty-state p {
      color: #64748B;
      font-size: 14px;
      margin: 0;
      max-width: 400px;
    }
    .mt-3 {
      margin-top: 24px;
    }
    .alert-error {
      background: #FEF2F2;
      color: #DC2626;
      border: 1px solid #FCA5A5;
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 16px;
    }
    .text-right {
      text-align: right;
    }
  `]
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
    private router: Router,
    private cdr: ChangeDetectorRef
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
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Failed to load applications. Please check API server connection.';
        this.isLoading = false;
        this.cdr.detectChanges();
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
          this.cdr.detectChanges();
        },
        error: (err) => {
          alert('Failed to delete application: ' + (err.error?.message || 'Error occurred'));
        },
      });
    }
  }
}
