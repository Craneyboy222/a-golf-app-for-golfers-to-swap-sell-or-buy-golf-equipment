import Joi from 'joi';

const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  passwordHash: Joi.string().min(8).required(),
  email: Joi.string().email().required(),
  profilePicture: Joi.string().uri().optional()
});

export const validateData = (type: string, data: any) => {
  let schema;
  switch (type) {
    case 'user':
      schema = userSchema;
      break;
    // Add more schemas for different data types...
    default:
      throw new Error('Invalid validation schema type');
  }

  const { error } = schema.validate(data);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
};