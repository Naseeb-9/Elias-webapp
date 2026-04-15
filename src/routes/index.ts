// Fix: Replaced placeholder content with a root router.
import express from 'express';
import authRoutes from './auth.routes.ts';
import assistantRoutes from './assistant.routes.ts';
import sessionRoutes from './session.routes.ts';
import uploadRoutes from './upload.routes.ts';
import processingRoutes from './processing.routes.ts';
import reportRoutes from './report.routes.ts';
import billingRoutes from './billing.routes.ts';
import workspaceRoutes from './workspace.routes.ts';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/assistant', assistantRoutes);
router.use('/sessions', sessionRoutes);
router.use('/upload', uploadRoutes);
router.use('/processing', processingRoutes);
router.use('/reports', reportRoutes);
router.use('/billing', billingRoutes);
router.use('/workspace', workspaceRoutes);

export default router;
