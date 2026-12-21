
import { z } from 'zod';

export const createJobApplicationSchema = z.object({
  company: z.string().trim().min(1, 'Company is required'),
  role: z.string().trim().min(1, 'Job role is required'),
  status: z.enum([
    'Applied',
    'Interview',
    'Pending',
    'Rejected',
    'Selected',
  ]).default('Applied'),
  date: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
  jobUrl: z.string().optional(),
});

export const updateJobApplicationSchema =
  createJobApplicationSchema.partial();
