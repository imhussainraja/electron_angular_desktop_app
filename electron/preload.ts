import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  isElectron: true,
  openBrowser: (url: string) => ipcRenderer.invoke("open-browser", url),
  focusApp: () => ipcRenderer.invoke("focus-app"),
});

