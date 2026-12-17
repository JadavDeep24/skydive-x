
const {
  app,
  BrowserWindow,
  desktopCapturer,
  session
} = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    title: "SKYDIVE-X",

    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile("src/index.html");
}

app.whenReady().then(() => {

  // Handle screen capture requests
  session.defaultSession.setDisplayMediaRequestHandler(
    async (request, callback) => {

      try {
        // Find available desktop screens
        const sources = await desktopCapturer.getSources({
          types: ["screen"],
          thumbnailSize: {
            width: 0,
            height: 0
          }
        });

        // Check whether a screen is available
        if (sources.length === 0) {
          callback(null);
          return;
        }

        // Grant the first available screen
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
