// Fix: Replaced placeholder content with workspace routes.
import express from 'express';
import * as workspaceController from '../controllers/workspace.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.get('/', requireAuth, workspaceController.getWorkspace);

export default router;
