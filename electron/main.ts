import { app, BrowserWindow, ipcMain, shell } from "electron";
import * as fs from "fs";
import * as path from "path";

let mainWindow: BrowserWindow | null = null;

const ANGULAR_DEV_SERVER_URL = "http://localhost:4200";
const ANGULAR_DIST_DIR = path.join(__dirname, "..", "dist", "nexus-pro");
const ANGULAR_BROWSER_INDEX_HTML = path.join(ANGULAR_DIST_DIR, "browser", "index.html");
const ANGULAR_ROOT_INDEX_HTML = path.join(ANGULAR_DIST_DIR, "index.html");
const ANGULAR_INDEX_HTML = fs.existsSync(ANGULAR_BROWSER_INDEX_HTML)
  ? ANGULAR_BROWSER_INDEX_HTML
  : ANGULAR_ROOT_INDEX_HTML;
const RENDERER_URL =
  process.env.ELECTRON_RENDERER_URL ??
  process.env.VITE_DEV_SERVER_URL ??
  null;

function createWindow() {
  mainWindow = new BrowserWindow({
    show: false,
    title: "Nexus Pro",
    width: 1440,
    height: 900,
    autoHideMenuBar: true,
    fullscreen: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.once("ready-to-show", () => {
    if (!mainWindow) return;
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    const isSafe = url.startsWith("file:") || url.startsWith(RENDERER_URL ?? ANGULAR_DEV_SERVER_URL);
    if (!isSafe) {
      event.preventDefault();
      void shell.openExternal(url);
    }
  });

  mainWindow.webContents.on("did-fail-load", (_event, errorCode, errorDescription, validatedURL) => {
    console.error("Renderer failed to load", { errorCode, errorDescription, validatedURL });
  });

  if (RENDERER_URL) {
    void mainWindow.loadURL(RENDERER_URL);
  } else {
    void mainWindow.loadFile(ANGULAR_INDEX_HTML);
  }
}

app.whenReady().then(() => {
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle("open-browser", async (_event, url: string) => {
  await shell.openExternal(url);
});

ipcMain.handle("focus-app", async () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  } else {
    createWindow();
  }
  return true;
});
