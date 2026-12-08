// Windows desktop shell: shows the same built web app (desktop/web) in its own window.
const { app, BrowserWindow, screen, shell } = require("electron");
const path = require("path");

// Tests point this at a throwaway folder, so they never touch the real saved accounts.
if (process.env.PONDTALK_DATA) app.setPath("userData", process.env.PONDTALK_DATA);

let win = null;

function createWindow() {
  win = new BrowserWindow({
    // 700px wide or less gives the app's full-window phone layout.
    width: 440,
    height: Math.min(880, screen.getPrimaryDisplay().workAreaSize.height - 20),
    minWidth: 380,
    minHeight: 560,
    title: "Pondtalk",
    backgroundColor: "#EAF4FF",
    autoHideMenuBar: true,
    icon: path.join(__dirname, "web", "icon-512.png"),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.removeMenu();
  // The window never leaves the app; any web link opens in the normal browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event) => event.preventDefault());
  win.loadFile(path.join(__dirname, "web", "index.html"));
}

if (!app.requestSingleInstanceLock()) {
  app.quit(); // already open: the first window comes to the front instead
} else {
  app.on("second-instance", () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(createWindow);
  app.on("window-all-closed", () => app.quit());
}
