import { ApiError } from '../utils/ApiError.js';

// Central error handling middleware
export const errorHandler = (err, req, res, next) => {
  // Log error for debugging (in real app, use proper logger)
  console.error('[ERROR]', err.message);

  // Check if it's an ApiError with status code
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Default error response
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
};

export default errorHandler;