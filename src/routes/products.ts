import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { createListing, updateListing, deleteListing, getListings, getListingById } from '../controllers/productController';
import logger from '../middleware/logger';

const router = express.Router();

// Middleware for validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/listings - Retrieves a list of all equipment listings with optional filters for category and condition
router.get('/', async (req: Request, res: Response) => {
  try {
    const listings = await getListings(req.query);
    res.status(200).json(listings);
  } catch (error) {
    logger.error(`Error fetching listings: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/listings - Creates a new listing for golf equipment
router.post('/',
  verifyToken,
  body('title').isString().notEmpty(),
  body('description').isString(),
  body('price').isDecimal(),
  body('category').isString().notEmpty(),
  body('condition').isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const newListing = await createListing(req.user.id, req.body);
      res.status(201).json(newListing);
    } catch (error) {
      logger.error(`Error creating listing: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// GET /api/listings/:id - Retrieves details of a specific listing by ID
router.get('/:id',
  param('id').isInt(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const listing = await getListingById(parseInt(req.params.id));
      if (!listing) {
        return res.status(404).json({ error: 'Listing not found' });
      }
      res.status(200).json(listing);
    } catch (error) {
      logger.error(`Error fetching listing: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// PUT /api/listings/:id - Updates a specific listing by ID
router.put('/:id',
  verifyToken,
  param('id').isInt(),
  body('title').optional().isString().notEmpty(),
  body('description').optional().isString(),
  body('price').optional().isDecimal(),
  body('category').optional().isString().notEmpty(),
  body('condition').optional().isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const updatedListing = await updateListing(parseInt(req.params.id), req.user.id, req.body);
      if (!updatedListing) {
        return res.status(404).json({ error: 'Listing not found or unauthorized' });
      }
      res.status(200).json(updatedListing);
    } catch (error) {
      logger.error(`Error updating listing: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// DELETE /api/listings/:id - Deletes a specific listing by ID
router.delete('/:id',
  verifyToken,
  param('id').isInt(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const success = await deleteListing(parseInt(req.params.id), req.user.id);
      if (!success) {
        return res.status(404).json({ error: 'Listing not found or unauthorized' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error(`Error deleting listing: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
