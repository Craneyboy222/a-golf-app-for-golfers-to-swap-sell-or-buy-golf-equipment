import { Request, Response } from 'express';
import { getAllUsers, getAllListings, deleteUser, deleteListing } from '../services/adminService';

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getListingsForAdmin = async (req: Request, res: Response) => {
    try {
        const listings = await getAllListings();
        res.json(listings);
    } catch (error) {
        console.error('Error fetching listings:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteUserController = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        await deleteUser(userId);
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteListingForAdmin = async (req: Request, res: Response) => {
    try {
        const listingId = req.params.id;
        await deleteListing(listingId);
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting listing:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};