// Fix: Replaced placeholder content with report routes.
import express from 'express';
import * as reportController from '../controllers/report.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.get('/', requireAuth, reportController.getAllReports);

export default router;
