
const { contextBridge, ipcRenderer } = require("electron");

// Expose a limited API to the renderer
contextBridge.exposeInMainWorld("skydive", {
  analyzeScreenshot: (imageData) =>
    ipcRenderer.invoke("gemini:analyze-screenshot", imageData),

  extractText: (imageData) =>
    ipcRenderer.invoke("ocr:extract-text", imageData)
});
