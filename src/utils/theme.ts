import { AppSettings } from "@/constants/shared";
import { getSelectedTheme, setSelectedTheme } from "@/utils/localStorage";
///////////////////////////////////////////////////////////////

/**
 * Gets the current theme setting for the application
 * @returns {string} The currently selected theme or default theme if none is set
 */
export function getTheme(): string {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    return getSelectedTheme() || AppSettings.DEFAULT_THEME;
  }
  return AppSettings.DEFAULT_THEME;
}

/**
 * Sets the theme for the application
 * @param {string} theme - The theme value to set
 */
export function setTheme(theme: string): void {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    setSelectedTheme(theme);
  }
}
