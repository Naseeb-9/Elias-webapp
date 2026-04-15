// Fix: Replaced placeholder content with assistant routes.
import express from 'express';
import { getSuggestion, generateSummary } from '../controllers/assistant.controller.ts';

const router = express.Router();

router.post('/suggestion', getSuggestion);
router.post('/summary', generateSummary);

export default router;
