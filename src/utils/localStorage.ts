import { LOCAL_STORAGE_KEYS } from "@/constants/shared";
import { PROMO_BANNER_DURATION } from "@/constants/shared";
///////////////////////////////////////////////////////////////

/**
 * Checks if the promo banner has been closed within the duration window
 * @returns {boolean} True if banner was closed recently, false otherwise
 */
export const isPromoBannerClosed = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return false;
  }
  const lastClosed = localStorage.getItem(
    LOCAL_STORAGE_KEYS.PROMO_BANNER_CLOSED
  );
  if (lastClosed) {
    const timeSinceClosed = Date.now() - parseInt(lastClosed);
    if (timeSinceClosed < PROMO_BANNER_DURATION) {
      return true;
    }
  }
  return false;
};

/**
 * Stores the timestamp when the promo banner was closed
 * @param {string} value - Timestamp string when banner was closed
 */
export const setPromoBannerClosed = (value: string) => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem(LOCAL_STORAGE_KEYS.PROMO_BANNER_CLOSED, value);
  return;
};

/**
 * Gets the currently selected theme from localStorage
 * @returns {string|null} The selected theme or null if not set
 */
export const getSelectedTheme = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return null;
  }
  return localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_THEME);
};

/**
 * Stores the selected theme in localStorage
 * @param {string} value - Theme value to store
 */
export const setSelectedTheme = (value: string) => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_THEME, value);
};

/**
 * Sets the user's logged in status in localStorage
 */
export const setLoggedIn = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem(LOCAL_STORAGE_KEYS.IS_LOGGED_IN, "true");
};

/**
 * Clears all data from localStorage
 */
export const clearLocalStorage = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.clear();
};

/**
 * Checks if the user is currently logged in
 * @returns {boolean} True if user is logged in, false otherwise
 */
export const isUserLoggedIn = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return false;
  }
  return localStorage.getItem(LOCAL_STORAGE_KEYS.IS_LOGGED_IN) === "true";
};
