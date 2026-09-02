import Contact from '../models/contact.js';
import mongoose from 'mongoose';

export const handleContactForm = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, error: 'All fields are required.' });
        }

        const payload = { name, email, message, timestamp: new Date() };

        if (mongoose.connection.readyState === 1) {
            const newDoc = new Contact(payload);
            await newDoc.save();
        } else {
            console.log('MongoDB is not active. Fallback log:', payload);
        }

        return res.status(201).json({
            success: true,
            message: 'Message received successfully.',
        });
    } catch (error) {
        console.error('Contact handler error:', error);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
};