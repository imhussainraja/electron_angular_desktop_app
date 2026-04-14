import { app, BrowserWindow, ipcMain, shell } from "electron";
import * as path from "path";

let mainWindow: BrowserWindow | null = null;

const ANGULAR_DEV_SERVER_URL = "http://localhost:4200";
const ANGULAR_DIST_DIR = path.join(__dirname, "..", "dist", "ng-tailadmin");
const ANGULAR_INDEX_HTML = path.join(ANGULAR_DIST_DIR, "index.html");
const RENDERER_URL =
  process.env.ELECTRON_RENDERER_URL ??
  process.env.VITE_DEV_SERVER_URL ??
  null;

function createWindow() {
  mainWindow = new BrowserWindow({
    show: false,
    title: "NEXUS-PRO",
    width: 1280,
    height: 800,
    autoHideMenuBar: true,
    fullscreen: true,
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
