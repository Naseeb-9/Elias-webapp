// Fix: Replaced placeholder content with an upload route.
import express from 'express';
import * as uploadController from '../controllers/upload.controller.ts';
import { requireAuth } from '../middleware/auth.middleware.ts';

const router = express.Router();

router.post('/', requireAuth, uploadController.handleUpload);

export default router;
