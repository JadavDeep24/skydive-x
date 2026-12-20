
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("GEMINI_API_KEY not found in .env");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });

  console.log("\nAvailable Gemini API models:\n");

  try {
    for await (const model of await ai.models.list()) {
      console.log("Model:", model.name);
      console.log("Display name:", model.displayName);
      console.log("Supported actions:", model.supportedActions);
      console.log("------------------------------");
    }
  } catch (error) {
    console.error("Could not retrieve models:", error.message);
  }
}

listModels();
