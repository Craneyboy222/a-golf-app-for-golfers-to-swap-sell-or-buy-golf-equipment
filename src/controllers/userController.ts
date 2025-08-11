import { Request, Response } from 'express';
import { getUserById, updateUserProfile } from '../services/userService';
import { validationResult } from 'express-validator';

export const getUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        const userProfile = await getUserById(userId);
        if (!userProfile) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(userProfile);
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const userId = req.params.id;
        const updateData = req.body;
        const updatedUser = await updateUserProfile(userId, updateData);
        res.json(updatedUser);
    } catch (error) {
        console.error('Error updating user profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};