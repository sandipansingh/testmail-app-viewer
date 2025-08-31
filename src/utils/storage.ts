import type { AppSettings } from "../types/email";

const SETTINGS_KEY = "testmail-app-settings";

export const getStoredSettings = (): Partial<AppSettings> => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export const saveSettings = (settings: Partial<AppSettings>): void => {
  try {
    const currentSettings = getStoredSettings();
    const newSettings = { ...currentSettings, ...settings };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
  } catch (error) {
    console.error("Failed to save settings:", error);
  }
};

export const getApiKey = (): string => {
  return getStoredSettings().apiKey || "";
};

export const getNamespace = (): string => {
  return getStoredSettings().namespace || "";
};

export const getTheme = (): "light" | "dark" => {
  return getStoredSettings().theme || "light";
};
