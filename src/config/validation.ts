import Joi from 'joi';

export const userRegistrationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required(),
  email: Joi.string().email({ minDomainSegments: 2 }).required()
});

export const listingSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().max(1000).required(),
  price: Joi.number().positive().required(),
  category: Joi.string().max(50).required(),
  condition: Joi.string().valid('new', 'used').required(),
  images: Joi.array().items(Joi.string().uri())
});