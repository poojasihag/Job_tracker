export type ApplicationStatus = 'Applied' | 'Interview' | 'Selected' | 'Rejected';

export interface JobApplication {
  _id?: string;
  id?: string;
  user?: string;
  companyName: string;
  jobTitle: string;
  location: string;
  status: ApplicationStatus;
  applicationDate: string | Date;
  jobUrl?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApplicationResponse {
  message: string;
  data: JobApplication;
}

export interface ApplicationListResponse {
  message: string;
  data: JobApplication[];
}
