
import { GoogleGenAI } from "@google/genai";
import { REPORT_USER_PROMPT_TEMPLATE } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateBuildPlan = async (idea: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key not found. Please set the API_KEY environment variable.");
  }
  
  try {
    const prompt = REPORT_USER_PROMPT_TEMPLATE.replace('{idea}', idea);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating build plan:", error);
    if (error instanceof Error) {
        return `Error: Failed to generate build plan. ${error.message}`;
    }
    return "An unknown error occurred while generating the build plan.";
  }
};
