
import JobApplication from '../models/JobApplication.js';

// GET all applications
export const getAllJobApplications = async (req, res, next) => {
  try {
    const applications = await JobApplication.find().sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// GET application by ID
export const getJobApplicationById = async (req, res, next) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE application
export const createJobApplication = async (req, res, next) => {
  try {
    const application = await JobApplication.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Application added successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE application
export const updateJobApplication = async (req, res, next) => {
  try {
    const application = await JobApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.json({
      success: true,
      message: 'Application updated successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE application
export const deleteJobApplication = async (req, res, next) => {
  try {
    const application = await JobApplication.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.json({
      success: true,
      message: 'Application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
