import express from 'express';
import cors from 'cors';
import contactRoutes from './routes/contact.routes.js';
import portfolioRoutes from './routes/portfolio.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/contact', contactRoutes);
app.use('/api/portfolio', portfolioRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date() });
});

export default app;