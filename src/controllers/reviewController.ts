import { Request, Response } from 'express';
import { submitReview, getUserReviews } from '../services/reviewService';
import { validationResult } from 'express-validator';

export const submitUserReview = async (req: Request, res: Response) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const reviewData = req.body;
        const newReview = await submitReview(reviewData);
        res.status(201).json(newReview);
    } catch (error) {
        console.error('Error submitting review:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getUserReviewsController = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId;
        const reviews = await getUserReviews(userId);
        res.json(reviews);
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};