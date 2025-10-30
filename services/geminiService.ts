import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we assume the key is available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateClothingImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `A photorealistic, high-resolution image of a single clothing item on a mannequin or flat lay. The background should be a neutral gray. The clothing item is: "${prompt}". Focus on clear details and professional fashion photography style.`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '3:4',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("No image was generated.");
  } catch (error) {
    console.error("Error generating clothing image:", error);
    throw error;
  }
};

export const virtualTryOn = async (personImage: ImageFile, garmentImage: ImageFile): Promise<string> => {
  try {
    const personImagePart = {
      inlineData: {
        mimeType: personImage.mimeType,
        data: personImage.base64,
      },
    };

    const garmentImagePart = {
      inlineData: {
        mimeType: garmentImage.mimeType,
        data: garmentImage.base64,
      },
    };

    const textPart = {
      text: "Take the person from the first image. Isolate the clothing item from the second image, ignoring its background (e.g., mannequin or flat lay). Realistically place this clothing item onto the person, making it look like they are wearing it. Preserve the person's pose, face, and the original background from the first image. The clothing should fit well and drape naturally according to their body shape. Output only the final composed photorealistic image.",
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [personImagePart, garmentImagePart, textPart] },
       config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
    }

    throw new Error("Virtual try-on failed to produce an image.");
  } catch (error) {
    console.error("Error in virtual try-on:", error);
    throw error;
  }
};


export const predictTrends = async (question: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "You are a highly respected fashion trend forecaster. Provide insightful, detailed, and well-structured answers about fashion trends. Use markdown for formatting.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error predicting trends:", error);
    throw error;
  }
};