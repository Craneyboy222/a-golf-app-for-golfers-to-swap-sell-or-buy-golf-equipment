import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT } from '../middleware/authMiddleware';
import { createOrder, getOrderById, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route: GET /api/orders
// Description: List all orders
// Access: Authenticated users
router.get('/', authenticateJWT, async (req: Request, res: Response) => {
  try {
    const orders = await listOrders(req.user.id);
    res.status(200).json(orders);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

// Route: POST /api/orders
// Description: Create a new order
// Access: Authenticated users
router.post(
  '/',
  authenticateJWT,
  body('listingId').isInt().withMessage('Listing ID must be an integer'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { listingId, quantity } = req.body;
      const order = await createOrder(req.user.id, listingId, quantity);
      res.status(201).json(order);
    } catch (error) {
      logger.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route: GET /api/orders/:id
// Description: Get order details by ID
// Access: Authenticated users
router.get(
  '/:id',
  authenticateJWT,
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const order = await getOrderById(req.user.id, parseInt(req.params.id));
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(200).json(order);
    } catch (error) {
      logger.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route: PUT /api/orders/:id
// Description: Update an order by ID
// Access: Authenticated users
router.put(
  '/:id',
  authenticateJWT,
  param('id').isInt().withMessage('Order ID must be an integer'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const updatedOrder = await updateOrder(req.user.id, parseInt(req.params.id), req.body);
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found or unauthorized' });
      }
      res.status(200).json(updatedOrder);
    } catch (error) {
      logger.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route: DELETE /api/orders/:id
// Description: Delete an order by ID
// Access: Authenticated users
router.delete(
  '/:id',
  authenticateJWT,
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const deleted = await deleteOrder(req.user.id, parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ message: 'Order not found or unauthorized' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

export default router;
