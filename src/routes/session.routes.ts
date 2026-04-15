// Fix: Replaced placeholder content with session routes.
import express from 'express';
import * as sessionController from '../controllers/session.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.get('/', requireAuth, sessionController.getAllSessions);
router.post('/', requireAuth, sessionController.createSession);
router.get('/:id', requireAuth, sessionController.getSessionById);

export default router;
