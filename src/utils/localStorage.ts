import { LOCAL_STORAGE_KEYS } from "@/constants/shared";
import { PROMO_BANNER_DURATION } from "@/constants/shared";
///////////////////////////////////////////////////////////////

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
 * Sets a value in localStorage
 * @param {string} key - The key of the value to set
 * @param {string} value - The value to set
 */
export const setValueToLocalStorage = (key: string, value: string) => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem(key, value);
};

/**
 * Gets a value from localStorage
 * @param {string} key - The key of the value to get
 * @returns {string|null} The value or null if not set
 */
export const getValueFromLocalStorage = (key: string) => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return null;
  }
  return localStorage.getItem(key);
};

/**
 * Clears a specific value from localStorage
 * @param {string} key - The key of the value to clear
 */
export const clearValueFromLocalStorage = (key: string) => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return;
  }
  localStorage.removeItem(key);
};

/**
 * Checks if the user is currently logged in
 * @returns {boolean} True if user is logged in, false otherwise
 */
export const isUserLoggedIn = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return false;
  }
  return getValueFromLocalStorage(LOCAL_STORAGE_KEYS.IS_LOGGED_IN) === "true";
};

/**
 * Checks if the promo banner has been closed within the duration window
 * @returns {boolean} True if banner was closed recently, false otherwise
 */
export const isPromoBannerClosed = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return false;
  }
  const lastClosed = getValueFromLocalStorage(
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
