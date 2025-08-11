import { Request, Response } from 'express';
import { createListing, getListingById, updateListing, deleteListing, getAllListings } from '../services/listingService';
import { validationResult } from 'express-validator';

export const getListings = async (req: Request, res: Response) => {
    try {
        const listings = await getAllListings(req.query);
        res.json(listings);
    } catch (error) {
        console.error('Error fetching listings:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const createListingController = async (req: Request, res: Response) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const listingData = req.body;
        const newListing = await createListing(listingData);
        res.status(201).json(newListing);
    } catch (error) {
        console.error('Error creating listing:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const getListing = async (req: Request, res: Response) => {
    try {
        const listingId = req.params.id;
        const listing = await getListingById(listingId);
        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }
        res.json(listing);
    } catch (error) {
        console.error('Error fetching listing:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateListingController = async (req: Request, res: Response) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const listingId = req.params.id;
        const updateData = req.body;
        const updatedListing = await updateListing(listingId, updateData);
        res.json(updatedListing);
    } catch (error) {
        console.error('Error updating listing:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteListingController = async (req: Request, res: Response) => {
    try {
        const listingId = req.params.id;
        await deleteListing(listingId);
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting listing:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};