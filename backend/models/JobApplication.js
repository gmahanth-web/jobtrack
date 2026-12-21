import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    position: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ['applied', 'interviewing', 'offer', 'rejected', 'hired'],
      default: 'applied'
    },
    appliedDate: {
      type: Date,
      required: true
    },
    notes: {
      type: String,
      trim: true,
      default: ''
    },
    jobUrl: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

const JobApplication = mongoose.model(
  'JobApplication',
  jobApplicationSchema
);

export default JobApplication;
