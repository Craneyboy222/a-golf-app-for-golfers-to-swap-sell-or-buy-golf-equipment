import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Listing, Review } from '../models'; // Assuming ORM models are defined here
import { authenticateAdmin, errorLogger, requestLogger } from '../middleware';

const router = express.Router();

// Middleware for admin authentication
router.use(authenticateAdmin);

// Example middleware for logging
router.use(requestLogger);

// Get all users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Get a specific user by ID
router.get('/users/:id', param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Delete a user by ID
router.delete('/users/:id', param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    await user.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Get all listings
router.get('/listings', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const listings = await Listing.findAll();
    res.json(listings);
  } catch (error) {
    next(error);
  }
});

// Delete a listing by ID
router.delete('/listings/:id', param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    await listing.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Error handling middleware
router.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  errorLogger(error); // Log the error
  res.status(500).json({ message: 'Internal server error' });
});

export default router;
