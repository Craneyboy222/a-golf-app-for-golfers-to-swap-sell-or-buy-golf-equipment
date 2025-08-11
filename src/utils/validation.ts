import { body, param, validationResult } from 'express-validator';

export const userValidationRules = () => {
  return [
    body('username').isString().isLength({ min: 3 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ];
};

export const listingValidationRules = () => {
  return [
    body('title').isString().isLength({ min: 5 }),
    body('price').isFloat({ gt: 0 }),
    body('description').isString().isLength({ min: 10 })
  ];
};

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};