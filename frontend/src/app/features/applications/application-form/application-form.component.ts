import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApplicationService } from '../../../core/services/application.service';

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="form-wrapper">
      <div class="form-card">
        <div class="form-header">
          <a routerLink="/dashboard" class="back-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back to Applications
          </a>
          <h2>{{ isEditMode ? 'Edit Application' : 'Add New Application' }}</h2>
          <p>{{ isEditMode ? 'Update the details for this application' : 'Fill in the information below to add a new tracking record' }}</p>
        </div>

        <div *ngIf="errorMessage" class="alert alert-error">
          {{ errorMessage }}
        </div>

        <div *ngIf="isLoadingData" class="state-container">
          <div class="spinner-large"></div>
          <p>Loading application data...</p>
        </div>

        <form *ngIf="!isLoadingData" [formGroup]="appForm" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group half-width">
              <label for="companyName">Company Name <span class="required">*</span></label>
              <input
                id="companyName"
                type="text"
                formControlName="companyName"
                placeholder="Google, Stripe, Microsoft..."
                class="form-control"
                [class.is-invalid]="isFieldInvalid('companyName')"
              />
              <div *ngIf="isFieldInvalid('companyName')" class="form-error">
                Company name is required
              </div>
            </div>

            <div class="form-group half-width">
              <label for="jobTitle">Job Title <span class="required">*</span></label>
              <input
                id="jobTitle"
                type="text"
                formControlName="jobTitle"
                placeholder="Frontend Developer, Full-Stack Intern..."
                class="form-control"
                [class.is-invalid]="isFieldInvalid('jobTitle')"
              />
              <div *ngIf="isFieldInvalid('jobTitle')" class="form-error">
                Job title is required
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group half-width">
              <label for="location">Location <span class="required">*</span></label>
              <input
                id="location"
                type="text"
                formControlName="location"
                placeholder="Remote, San Francisco, CA, London..."
                class="form-control"
                [class.is-invalid]="isFieldInvalid('location')"
              />
              <div *ngIf="isFieldInvalid('location')" class="form-error">
                Location is required
              </div>
            </div>

            <div class="form-group half-width">
              <label for="status">Application Status <span class="required">*</span></label>
              <select id="status" formControlName="status" class="form-control">
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group half-width">
              <label for="applicationDate">Application Date</label>
              <input
                id="applicationDate"
                type="date"
                formControlName="applicationDate"
                class="form-control"
              />
            </div>

            <div class="form-group half-width">
              <label for="jobUrl">Job URL / Link</label>
              <input
                id="jobUrl"
                type="url"
                formControlName="jobUrl"
                placeholder="https://company.com/careers/job-123"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('jobUrl')"
              />
              <div *ngIf="isFieldInvalid('jobUrl')" class="form-error">
                Please enter a valid URL (e.g. https://...)
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="notes">Notes / Salary / Contacts</label>
            <textarea
              id="notes"
              formControlName="notes"
              rows="4"
              placeholder="Referred by John, 1st interview scheduled on Friday, target salary $90k..."
              class="form-control textarea-control"
            ></textarea>
          </div>

          <div class="form-actions">
            <a routerLink="/dashboard" class="btn btn-outline">Cancel</a>
            <button type="submit" [disabled]="appForm.invalid || isSubmitting" class="btn btn-primary">
              <span *ngIf="!isSubmitting">{{ isEditMode ? 'Save Changes' : 'Create Application' }}</span>
              <span *ngIf="isSubmitting" class="spinner">Saving...</span>
            </button>
          </div>
        </form>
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
    .form-wrapper {
      max-width: 800px;
      margin: 0 auto;
    }
    .form-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 32px;
    }
    .form-header {
      margin-bottom: 24px;
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #64748B;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 16px;
      transition: color 0.2s;
    }
    .back-link:hover {
      color: #111827;
    }
    .form-header h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 4px 0;
      color: #111827;
    }
    .form-header p {
      color: #64748B;
      margin: 0;
      font-size: 14px;
    }
    .form-row {
      display: flex;
      gap: 24px;
      margin-bottom: 20px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .half-width {
      flex: 1;
      margin-bottom: 0;
    }
    label {
      display: block;
      font-size: 14px;
      font-weight: 500;
      color: #334155;
      margin-bottom: 6px;
    }
    .required { color: #DC2626; }
    
    .form-control {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      font-size: 14px;
      color: #111827;
      background-color: #FFFFFF;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
      font-family: inherit;
    }
    .form-control:focus {
      outline: none;
      border-color: #2563EB;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
    .form-control.is-invalid {
      border-color: #DC2626;
    }
    .form-control.is-invalid:focus {
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
    }
    .textarea-control {
      resize: vertical;
    }
    .form-error {
      color: #DC2626;
      font-size: 12px;
      margin-top: 4px;
    }
    
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #E2E8F0;
    }
    
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 20px;
      border-radius: 6px;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
      border: 1px solid transparent;
    }
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-primary {
      background-color: #2563EB;
      color: #FFFFFF;
    }
    .btn-primary:hover:not(:disabled) {
      background-color: #1D4ED8;
    }
    .btn-outline {
      background-color: #FFFFFF;
      border-color: #E2E8F0;
      color: #475569;
    }
    .btn-outline:hover:not(:disabled) {
      background-color: #F8FAFC;
      color: #111827;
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
    .spinner {
      display: inline-block;
      position: relative;
    }
    .spinner::after {
      content: '';
      position: absolute;
      width: 14px;
      height: 14px;
      top: 50%;
      left: 100%;
      margin-left: 8px;
      margin-top: -7px;
      border: 2px solid rgba(255,255,255,0.5);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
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

    @media (max-width: 640px) {
      .form-row { flex-direction: column; gap: 20px; }
    }
  `]
})
export class ApplicationFormComponent implements OnInit {
  appForm: FormGroup;
  isEditMode = false;
  appId: string | null = null;
  isLoadingData = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private appService: ApplicationService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    const today = new Date().toISOString().substring(0, 10);
    this.appForm = this.fb.group({
      companyName: ['', [Validators.required]],
      jobTitle: ['', [Validators.required]],
      location: ['', [Validators.required]],
      status: ['Applied', [Validators.required]],
      applicationDate: [today, [Validators.required]],
      jobUrl: ['', [Validators.pattern('https?://.+')]],
      notes: [''],
    });
  }

  ngOnInit(): void {
    this.appId = this.route.snapshot.paramMap.get('id');
    if (this.appId) {
      this.isEditMode = true;
      this.loadApplicationData(this.appId);
    }
  }

  loadApplicationData(id: string): void {
    this.isLoadingData = true;
    this.appService.getApplicationById(id).subscribe({
      next: (res) => {
        const app = res.data;
        let formattedDate = new Date().toISOString().substring(0, 10);
        try {
          if (app && app.applicationDate) {
            const d = new Date(app.applicationDate);
            if (!isNaN(d.getTime())) {
              formattedDate = d.toISOString().substring(0, 10);
            }
          }
        } catch (e) {
          console.warn('Error formatting applicationDate:', e);
        }

        this.appForm.patchValue({
          companyName: app.companyName,
          jobTitle: app.jobTitle,
          location: app.location,
          status: app.status,
          applicationDate: formattedDate,
          jobUrl: app.jobUrl || '',
          notes: app.notes || '',
        });
        this.isLoadingData = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to load application details.';
        this.isLoadingData = false;
        this.cdr.detectChanges();
      },
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.appForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.appForm.invalid) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    const payload = this.appForm.value;

    if (this.isEditMode && this.appId) {
      this.appService.updateApplication(this.appId, payload).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.errorMessage = err.error?.message || 'Failed to update application';
          this.cdr.detectChanges();
        },
      });
    } else {
      this.appService.createApplication(payload).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.errorMessage = err.error?.message || 'Failed to create application';
          this.cdr.detectChanges();
        },
      });
    }
  }
}
