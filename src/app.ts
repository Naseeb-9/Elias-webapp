// Fix: Replaced placeholder content with Express app setup.
import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import routes from './routes/index.ts';
import { errorHandler } from './middleware/error.middleware.ts';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', message: 'Elias Health API is running' });
});

app.use('/api', routes);

app.use(errorHandler);

export default app;
