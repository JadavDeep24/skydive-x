
const {
  app,
  BrowserWindow,
  desktopCapturer,
  session,
  ipcMain
} = require("electron");

const path = require("path");
const dotenv = require("dotenv");

// Load API key from the project root .env file
dotenv.config({
  path: path.join(__dirname, "..", ".env")
});

// Create Electron window
function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    title: "SKYDIVE-X",

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile("src/index.html");
}

// Handle screenshot analysis requests from the renderer
ipcMain.handle("gemini:analyze-screenshot", async (event, imageData) => {
  try {
    if (typeof imageData !== "string") {
      throw new Error("Invalid image data.");
    }

    // Accept only PNG or JPEG data URLs
    const match = imageData.match(
      /^data:(image\/png|image\/jpeg);base64,([A-Za-z0-9+/=]+)$/
    );

    if (!match) {
      throw new Error("Only PNG and JPEG screenshots are supported.");
    }

    const mimeType = match[1];
    const base64Data = match[2];

    // Limit image size to approximately 8 MB
    if (base64Data.length > 8 * 1024 * 1024) {
      throw new Error("Screenshot is too large. Please use a smaller image.");
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("Gemini API key was not found in .env.");
    }

    console.log("Loading Gemini SDK...");

    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({ apiKey });

    console.log("Sending screenshot to Gemini...");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType,
            data: base64Data
          }
        },
        {
          text: "Describe what is visible on this desktop screenshot. Read visible text and identify the applications and interface elements."
        }
      ]
    });

    return {
      success: true,
      text: response.text || "Gemini returned an empty response."
    };

  } catch (error) {
    console.error("Gemini screenshot analysis error:", error);

    return {
      success: false,
      error: error.message || "Screenshot analysis failed."
    };
  }
});

// Configure desktop screen capture
app.whenReady().then(() => {

  session.defaultSession.setDisplayMediaRequestHandler(
    async (request, callback) => {
      try {
        const sources = await desktopCapturer.getSources({
          types: ["screen"],
          thumbnailSize: {
            width: 0,
            height: 0
          }
        });

        if (sources.length === 0) {
          callback(null);
          return;
        }

        callback({
          video: sources[0]
        });

      } catch (error) {
        console.error("Screen capture error:", error);
        callback(null);
      }
    }
  );

  createWindow();

});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
