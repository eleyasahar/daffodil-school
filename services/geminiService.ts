
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIProgressFeedback = async (studentName: string, marks: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a short, encouraging progress summary for a student named ${studentName} based on these marks: ${JSON.stringify(marks)}. The feedback should be suitable for parents to read. Keep it under 100 words.`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Feedback error:", error);
    return "Keep up the hard work! Consistency is key to academic success.";
  }
};

export const checkOverdueFeesAndDraftMessage = async (parentName: string, months: number, amount: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Draft a polite but firm SMS reminder for a parent named ${parentName} whose school fee is overdue by ${months} months (Total: ₹${amount}). Mention Daffodil Academy, Bijnor.`,
      config: {
        temperature: 0.5,
      },
    });
    return response.text;
  } catch (error) {
    return `Dear Parent, this is a reminder from Daffodil Academy regarding overdue fees of ₹${amount} for the last ${months} months. Please clear as soon as possible.`;
  }
};
