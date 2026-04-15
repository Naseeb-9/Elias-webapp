// Fix: Replaced placeholder content with billing routes.
import express from 'express';
import * as billingController from '../controllers/billing.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.get('/status', requireAuth, billingController.getBillingStatus);

export default router;
