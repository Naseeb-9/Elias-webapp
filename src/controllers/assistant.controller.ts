// Fix: Implemented AI assistant features using the Gemini API, following all guidelines.
import type { Request, Response, NextFunction } from 'express';
// Correct import based on guidelines
import { GoogleGenAI } from '@google/genai';

let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
    if (!aiInstance) {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY environment variable is required');
        }
        aiInstance = new GoogleGenAI({ apiKey });
    }
    return aiInstance;
};

export const getSuggestion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { transcript } = req.body;

        if (!transcript || typeof transcript !== 'string') {
            return res.status(400).json({ message: 'A valid transcript string is required' });
        }
        
        const prompt = `Based on the following clinical transcript, suggest a next question for the clinician to ask the patient.\n\nTranscript:\n${transcript}\n\nSuggested question:`;

        const ai = getAI();
        // generateContent call as per guidelines
        // Using 'gemini-3-flash-preview' for basic text tasks
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview', 
            contents: prompt,
            config: {
                systemInstruction: "You are a helpful AI assistant for clinicians. Your role is to provide suggestions based on conversation transcripts.",
            }
        });

        // Extracting text as per guidelines
        const suggestion = response.text;
        res.json({ suggestion });

    } catch (error) {
        next(error);
    }
};

export const generateSummary = async (req: Request, res: Response, next: NextFunction) => {
     try {
        const { transcript } = req.body;

        if (!transcript || typeof transcript !== 'string') {
            return res.status(400).json({ message: 'A valid transcript string is required' });
        }
        
        const prompt = `Summarize the following clinical transcript into a concise report.\n\nTranscript:\n${transcript}\n\nSummary:`;

        const ai = getAI();
        // generateContent call as per guidelines
        // Using 'gemini-3.1-pro-preview' for complex text reasoning/summarization tasks
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-pro-preview', 
            contents: prompt,
             config: {
                systemInstruction: "You are an expert AI medical scribe. Your task is to generate concise and accurate clinical summaries from transcripts.",
            }
        });

        // Extracting text as per guidelines
        const summary = response.text;
        res.json({ summary });

    } catch (error) {
        next(error);
    }
}