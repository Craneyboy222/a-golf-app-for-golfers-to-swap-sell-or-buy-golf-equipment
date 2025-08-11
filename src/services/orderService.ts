import { Request, Response, NextFunction } from 'express';
import { Order, validateOrder } from '../models/order';
import { User } from '../models/user';
import { Listing } from '../models/listing';
import { PaymentService } from './paymentService';
import { logger } from '../utils/logger';

class OrderService {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate order data
      const { error } = validateOrder(req.body);
      if (error) return res.status(400).send(error.details[0].message);

      // Authenticate user
      const user = await User.findById(req.user.id);
      if (!user) return res.status(401).send('Unauthorized');

      // Check if listing exists
      const listing = await Listing.findById(req.body.listingId);
      if (!listing) return res.status(404).send('Listing not found');

      // Create and save new order
      const order = new Order({
        buyer: req.user.id,
        seller: listing.user_id,
        listing: req.body.listingId,
        amount: listing.price,
        status: 'Pending'
      });

      await order.save();

      // Process payment
      const paymentResult = await PaymentService.processPayment(order.amount, req.body.paymentDetails);
      if (!paymentResult.success) return res.status(400).send('Payment failed');

      // Update order status
      order.status = 'Completed';
      await order.save();

      res.status(201).send(order);
    } catch (error) {
      logger.error('Error creating order', { error });
      next(error);
    }
  }

  async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await Order.findById(req.params.id).populate('buyer seller listing');
      if (!order) return res.status(404).send('Order not found');

      // Authorization: ensure the user is either the buyer or the seller
      if (order.buyer.toString() !== req.user.id && order.seller.toString() !== req.user.id) {
        return res.status(403).send('Access denied');
      }

      res.send(order);
    } catch (error) {
      logger.error('Error retrieving order', { error });
      next(error);
    }
  }

  async cancelOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await Order.findById(req.params.id);
      if (!order) return res.status(404).send('Order not found');

      // Authorization: only the buyer can cancel
      if (order.buyer.toString() !== req.user.id) {
        return res.status(403).send('Only the buyer can cancel the order');
      }

      // Check if order can be canceled
      if (order.status !== 'Pending') {
        return res.status(400).send('Order cannot be canceled');
      }

      // Update order status
      order.status = 'Canceled';
      await order.save();

      res.send(order);
    } catch (error) {
      logger.error('Error canceling order', { error });
      next(error);
    }
  }
}

export const orderService = new OrderService();
