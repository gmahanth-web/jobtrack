
import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Pending', 'Rejected', 'Selected'],
      default: 'Applied',
    },
    date: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    jobUrl: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

const JobApplication = mongoose.model(
  'JobApplication',
  jobApplicationSchema
);

export default JobApplication;
