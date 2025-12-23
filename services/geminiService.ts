
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { PRONUNCIATION_PROMPT, WRITING_ASSISTANT_PROMPT, ROLE_PLAY_SYSTEM_INSTRUCTION } from '../constants';
import { UserLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const createChatSession = (systemInstruction: string): Chat => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    },
  });
};

export const sendMessageToChat = async (chat: Chat, message: string): Promise<GenerateContentResponse> => {
  try {
    const response = await chat.sendMessage({ message });
    return response;
  } catch (error) {
    console.error("Error sending message to chat:", error);
    throw error;
  }
};

export const checkPronunciation = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: PRONUNCIATION_PROMPT(text),
    });
    return response.text || "I couldn't analyze the pronunciation.";
  } catch (error) {
    console.error("Error checking pronunciation:", error);
    return "Sorry, I couldn't analyze the pronunciation. Please try again.";
  }
};

export const generateImageForWord = async (word: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A clear, simple, high-quality photograph of "${word}" on a white background. Educational style for a vocabulary flashcard.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image was generated.");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const getWritingFeedback = async (text: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: WRITING_ASSISTANT_PROMPT(text)
        });
        return response.text || "No feedback generated.";
    } catch (error) {
        console.error("Error getting writing feedback:", error);
        return "Sorry, I couldn't provide feedback at this time. Please try again later.";
    }
};

export const createRolePlaySession = (scenario: string): Chat => {
    return ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
            systemInstruction: ROLE_PLAY_SYSTEM_INSTRUCTION(scenario),
        },
    });
};
