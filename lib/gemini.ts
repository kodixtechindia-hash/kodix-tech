
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from environment variables");
}

if (!process.env.GEMINI_MODEL) {
  throw new Error("GEMINI_MODEL is missing from environment variables");
}

export const gemini = new GoogleGenAI({
  apiKey,
});

export const GEMINI_MODEL = process.env.GEMINI_MODEL;
