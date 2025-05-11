import { AppSettings, LOCAL_STORAGE_KEYS } from "@/constants/shared";
import {
  setValueToLocalStorage,
  getValueFromLocalStorage,
} from "@/utils/localStorage";
///////////////////////////////////////////////////////////////

/**
 * Gets the theme for the application
 * @returns {string} The currently selected theme or default theme if none is set
 */
export function getTheme(): string {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    return (
      getValueFromLocalStorage(LOCAL_STORAGE_KEYS.SELECTED_THEME) ||
      AppSettings.DEFAULT_THEME
    );
  }
  return AppSettings.DEFAULT_THEME;
}

/**
 * Sets the theme for the application
 * @param {string} theme - The theme value to set
 */
export function setTheme(theme: string): void {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    setValueToLocalStorage(LOCAL_STORAGE_KEYS.SELECTED_THEME, theme);
  }
}
