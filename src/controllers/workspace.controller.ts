// Fix: Replaced placeholder content with a mock workspace controller.
import type { Request, Response } from 'express';

export const getWorkspace = (req: Request, res: Response) => {
    res.json({ workspace: { name: 'My Clinic' } });
};
