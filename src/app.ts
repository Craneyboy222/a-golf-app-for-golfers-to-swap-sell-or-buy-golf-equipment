import express from 'express';
import userRoutes from './routes/userRoutes';
import listingRoutes from './routes/listingRoutes';

const app = express();

app.use('/api/users', userRoutes);
app.use('/api/listings', listingRoutes);

export default app;