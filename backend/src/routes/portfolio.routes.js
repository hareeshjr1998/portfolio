import { Router } from 'express';
import { getPortfolioDetails } from '../controllers/portfolio.controller.js';

const router = Router();
router.get('/', getPortfolioDetails);

export default router;