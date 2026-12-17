
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

// Read the API key from .env
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY was not found in .env");
  process.exit(1);
}

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

async function testGemini() {
  try {
    console.log("Connecting to Gemini...");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Reply with exactly: SKYDIVE-X CONNECTED"
    });

    console.log("\nGemini response:");
    console.log(response.text);

    console.log("\nSUCCESS: Gemini API connection is working!");
  } catch (error) {
    console.error("\nGemini API test failed:");
    console.error(error.message);
  }
}

testGemini();
