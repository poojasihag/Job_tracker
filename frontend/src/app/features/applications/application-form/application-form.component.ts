import { Component, OnInit } from '@angular/core';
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
          <a routerLink="/dashboard" class="back-link">← Back to Dashboard</a>
          <h2>{{ isEditMode ? 'Edit Job Application' : 'Add New Application' }}</h2>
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
              <label for="companyName">Company Name *</label>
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
              <label for="jobTitle">Job Title *</label>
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
              <label for="location">Location *</label>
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
              <label for="status">Application Status *</label>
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
  `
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
    private router: Router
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
        if (app.applicationDate) {
          formattedDate = new Date(app.applicationDate).toISOString().substring(0, 10);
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
      },
      error: (err) => {
        this.errorMessage = 'Failed to load application details.';
        this.isLoadingData = false;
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
        },
      });
    }
  }
}
