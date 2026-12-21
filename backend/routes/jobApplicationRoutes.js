
import express from 'express';

import {
  getAllJobApplications,
  getJobApplicationById,
  createJobApplication,
  updateJobApplication,
  deleteJobApplication,
} from '../controllers/jobApplicationController.js';

import {
  createJobApplicationSchema,
  updateJobApplicationSchema,
} from '../validators/jobApplication.schema.js';

const router = express.Router();

const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: result.error.issues
        .map(issue => issue.message)
        .join(', '),
    });
  }

  req.body = result.data;
  next();
};

router.get('/', getAllJobApplications);
router.get('/:id', getJobApplicationById);

router.post(
  '/',
  validateBody(createJobApplicationSchema),
  createJobApplication
);

router.put(
  '/:id',
  validateBody(updateJobApplicationSchema),
  updateJobApplication
);

router.delete('/:id', deleteJobApplication);

export default router;
