import {
  AppSettings,
  LOCAL_STORAGE_KEYS,
  SPECIAL_DATES_THEMES,
  THEMES,
} from "@/constants/shared";
import {
  setValueToLocalStorage,
  getValueFromLocalStorage,
} from "@/utils/localStorage";
///////////////////////////////////////////////////////////////

/**
 * Gets the today's date in MM-DD format
 * @returns {string} The today's date in MM-DD format
 */
function getTodayKey(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${month}-${day}`;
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

/**
 * Gets the current theme for the application
 *
 * This function determines the theme in the following order:
 * 1. If seasonal themes are enabled and today matches a special date, returns the seasonal theme
 * 2. If running in browser, returns the user's selected theme from localStorage
 * 3. Falls back to the default theme
 *
 * @returns {string} The theme name to use
 */
export function getTheme(): string {
  // const todayKey = getTodayKey();
  const todayKey = "10-31";

  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    if (
      AppSettings.ENABLE_SEASONAL_THEMES &&
      todayKey in SPECIAL_DATES_THEMES
    ) {
      const seasonalTheme = SPECIAL_DATES_THEMES[todayKey];
      if (THEMES.includes(seasonalTheme)) {
        setTheme(seasonalTheme);
        return seasonalTheme;
      }
    } else {
      return (
        getValueFromLocalStorage(LOCAL_STORAGE_KEYS.SELECTED_THEME) ||
        AppSettings.DEFAULT_THEME
      );
    }
  }
  return AppSettings.DEFAULT_THEME;
}
