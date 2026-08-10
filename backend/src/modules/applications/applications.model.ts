import mongoose, { Schema, Document } from 'mongoose';

export type ApplicationStatus = 'Applied' | 'Interview' | 'Selected' | 'Rejected';

export interface IApplication extends Document {
  user: mongoose.Types.ObjectId;
  companyName: string;
  jobTitle: string;
  location: string;
  status: ApplicationStatus;
  applicationDate: Date;
  jobUrl?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    companyName: { type: String, required: true, trim: true },
    jobTitle: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
      default: 'Applied',
      required: true,
    },
    applicationDate: { type: Date, required: true, default: Date.now },
    jobUrl: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },
  },
  {
    timestamps: true,
  }
);

export const ApplicationModel = mongoose.model<IApplication>('Application', ApplicationSchema);
