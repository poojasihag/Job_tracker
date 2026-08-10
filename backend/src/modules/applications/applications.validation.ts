import { z } from 'zod';

export const createApplicationSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  jobTitle: z.string().min(1, 'Job title is required'),
  location: z.string().min(1, 'Location is required'),
  status: z.enum(['Applied', 'Interview', 'Selected', 'Rejected']),
  applicationDate: z.string().or(z.date()).optional().transform((val) => (val ? new Date(val) : new Date())),
  jobUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
  notes: z.string().optional(),
});

export const updateApplicationSchema = createApplicationSchema.partial();

export type CreateApplicationDTO = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationDTO = z.infer<typeof updateApplicationSchema>;
