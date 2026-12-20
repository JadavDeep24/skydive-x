
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function testAgentModel() {
  try {
    console.log("Testing Gemini 3.8 Flash...");

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
        Convert this user command into a simple action plan:

        "Open Notepad and write Hello SKYDIVE-X."

        Return the steps in a numbered list.
        Do not execute anything.
      `
    });

    console.log("\nGemini response:\n");
    console.log(response.text);

    console.log("\nAgent model test successful!");

  } catch (error) {
    console.error("\nAgent model test failed:");
    console.error(error.message);
  }
}

testAgentModel();
