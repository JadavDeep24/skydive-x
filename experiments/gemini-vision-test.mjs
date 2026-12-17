
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { readFile } from "node:fs/promises";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY was not found in .env");
}

const ai = new GoogleGenAI({ apiKey });

async function analyzeScreenshot() {
  try {
    console.log("Loading SKYDIVE-X screenshot...");

    const image = await readFile(
      new URL("./screenshot-test.png", import.meta.url)
    );

    console.log("Sending screenshot to Gemini...");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType: "image/png",
            data: image.toString("base64")
          }
        },
        {
          text: "Describe what is visible in this screenshot. Read the visible text and explain what application or content is shown."
        }
      ]
    });

    console.log("\nGEMINI SCREEN ANALYSIS:\n");
    console.log(response.text);

    console.log("\nSUCCESS: Screenshot analysis completed!");

  } catch (error) {
    console.error("\nScreenshot analysis failed:");
    console.error(error.message);
  }
}

analyzeScreenshot();
