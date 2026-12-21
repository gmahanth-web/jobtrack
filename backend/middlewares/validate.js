import { createJobApplicationSchema, updateJobApplicationSchema } from '../validators/jobApplication.schema.js';

export const validate = (schema) => async (req, res, next) => {
  try {
    // Validate only the relevant body part based on schema name
    const { error } = schema.parse({
      ...req.body,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((detail) => detail.message).join(', '),
      });
    }

    next();
  } catch (err) {
    next(err);
  }
};

export const createValidation = validate(createJobApplicationSchema);
export const updateValidation = validate(updateJobApplicationSchema);