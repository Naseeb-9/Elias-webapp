// Fix: Replaced placeholder content with a processing route.
import express from 'express';
import * as processingController from '../controllers/processing.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.post('/', requireAuth, processingController.startProcessing);

export default router;
