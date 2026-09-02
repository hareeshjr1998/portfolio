import app from './app.js';
import mongoose from 'mongoose';
import { ENV } from './config/env.js';

const startServer = async () => {
    try {
        await mongoose.connect(ENV.MONGO_URI, { serverSelectionTimeoutMS: 2000 });
        console.log('✓ MongoDB connected');
    } catch (err) {
        console.warn('⚠ MongoDB connection skipped. Message fallback active.');
    }

    app.listen(ENV.PORT, () => {
        console.log(`🚀 Backend running at http://localhost:${ENV.PORT}`);
    });
};

startServer();