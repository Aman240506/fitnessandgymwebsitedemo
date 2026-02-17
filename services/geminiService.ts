
import { GoogleGenAI, Type } from "@google/genai";
import { FitnessPlan, UserInfo } from "../types";

// Strict API Key initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const FITNESS_PLAN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    planName: { type: Type.STRING, description: 'Creative name for the workout plan' },
    duration: { type: Type.STRING, description: 'e.g. 12 Weeks Elite Phase' },
    monthlyPricing: { type: Type.NUMBER, description: 'Monthly price in INR between 5000 and 25000 based on complexity' },
    workoutSplit: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: 'List of 5-6 focused workout days'
    },
    dietaryFocus: { type: Type.STRING, description: 'Main macro-nutrient focus' },
    usp: { type: Type.STRING, description: 'One unique thing about this tailored plan' },
    summary: { type: Type.STRING, description: 'A short motivational summary' },
  },
  required: ['planName', 'duration', 'monthlyPricing', 'workoutSplit', 'dietaryFocus', 'usp', 'summary'],
};

export const generateFitnessPlan = async (userInfo: UserInfo): Promise<FitnessPlan> => {
  const prompt = `
    You are the head AI coach at VAJRA FITNESS, an ultra-premium gym in India.
    Create a highly personalized, high-performance training and nutrition protocol for the following client:
    - Name: ${userInfo.name}
    - Age: ${userInfo.age}
    - Weight: ${userInfo.weight}kg
    - Height: ${userInfo.height}cm
    - Fitness Goal: ${userInfo.goal}

    The plan should feel exclusive, scientifically backed, and worth a premium price. 
    Pricing must be in INR (Indian Rupees).
  `;

  // Using gemini-3-flash-preview for fast, reliable text tasks
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: FITNESS_PLAN_SCHEMA,
    },
  });

  // response.text is a property, not a method
  const resultText = response.text;
  if (!resultText) throw new Error("Failed to generate plan");
  return JSON.parse(resultText.trim()) as FitnessPlan;
};
