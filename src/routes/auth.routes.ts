// Fix: Replaced placeholder content with authentication routes.
import express from 'express';
import { signup, login } from '../controllers/auth.controller.ts';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

export default router;
