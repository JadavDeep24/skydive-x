
import { createWorker } from "tesseract.js";

const imagePath = "experiments/screenshot-test.png";

async function runOCR() {
  console.log("Starting SKYDIVE-X OCR test...");

  const worker = await createWorker("eng");

  try {
    console.log("Reading screenshot...");

    const result = await worker.recognize(imagePath);

    console.log("\n========== OCR RESULT ==========\n");
    console.log(result.data.text);
    console.log("\n========== CONFIDENCE ==========");
    console.log(result.data.confidence);
    console.log("\nOCR test completed!");

  } catch (error) {
    console.error("OCR error:", error);

  } finally {
    await worker.terminate();
  }
}

runOCR();
