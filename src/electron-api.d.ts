export {};

declare global {
  interface Window {
    electronAPI?: {
      isElectron: boolean;
      openBrowser: (url: string) => Promise<void>;
      focusApp: () => Promise<boolean>;
    };
  }
}

