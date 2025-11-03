
import { GoogleGenAI, Type } from "@google/genai";
import { Roadmap } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const roadmapSchema = {
    type: Type.OBJECT,
    properties: {
        skill: {
            type: Type.STRING,
            description: "The name of the skill the roadmap is for."
        },
        totalHours: {
            type: Type.NUMBER,
            description: "A reasonable total estimate of hours to complete the entire roadmap."
        },
        levels: {
            type: Type.ARRAY,
            description: "An array of learning levels, typically Beginner, Intermediate, and Advanced.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: {
                        type: Type.STRING,
                        description: "The title of the level (e.g., 'Beginner', 'Intermediate')."
                    },
                    topics: {
                        type: Type.ARRAY,
                        description: "An array of topics to learn within this level.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: {
                                    type: Type.STRING,
                                    description: "A unique slug-like identifier for the topic (e.g., 'python-basics')."
                                },
                                title: {
                                    type: Type.STRING,
                                    description: "The title of the learning topic."
                                },
                                description: {
                                    type: Type.STRING,
                                    description: "A brief, one-sentence description of what this topic covers."
                                },
                                hours: {
                                    type: Type.NUMBER,
                                    description: "Estimated hours to learn this specific topic."
                                }
                            },
                            required: ['id', 'title', 'description', 'hours']
                        }
                    }
                },
                required: ['title', 'topics']
            }
        }
    },
    required: ['skill', 'totalHours', 'levels']
};

export const generateRoadmap = async (skillName: string): Promise<Roadmap> => {
    try {
        const prompt = `Generate a detailed, gamified skill roadmap for learning "${skillName}". The roadmap should be structured for a motivated beginner and include distinct 'Beginner', 'Intermediate', and 'Advanced' levels. For each topic, provide a unique ID, a clear title, a concise one-sentence description, and a reasonable estimate of the hours required to master it. Ensure the total hours for the entire roadmap are also calculated. Your response must be a valid JSON object adhering to the provided schema.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: roadmapSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText) as Roadmap;
        return parsedData;

    } catch (error) {
        console.error("Error generating roadmap with Gemini API:", error);
        throw new Error("Failed to generate skill roadmap. The model may be unavailable or the request was invalid.");
    }
};
