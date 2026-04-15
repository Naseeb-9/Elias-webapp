// Fix: Replaced placeholder content with a mock report controller.
import type { Request, Response } from 'express';

export const getAllReports = (req: Request, res: Response) => {
    res.json({ reports: [] });
};
