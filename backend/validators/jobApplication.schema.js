import { z } from 'zod';

export const createJobApplicationSchema = z.object({
  company: z.string().trim().min(1, 'Company is required'),
  title: z.string().trim().min(1, 'Job title is required'),
  position: z.string().trim().min(1, 'Position is required'),
  status: z.enum([
    'applied',
    'interviewing',
    'offer',
    'rejected',
    'hired'
  ]).default('applied'),
  appliedDate: z.string().min(1, 'Applied date is required'),
  notes: z.string().optional(),
  jobUrl: z.string().optional()
});

export const updateJobApplicationSchema =
  createJobApplicationSchema.partial();
