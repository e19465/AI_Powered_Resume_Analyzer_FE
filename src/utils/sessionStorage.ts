/**
 * Sets a value in session storage with the given key
 * @param {string} key - The key to store the value under
 * @param {any} value - The value to store
 */
export const setSessionStorageValue = (key: string, value: any) => {
  if (typeof window !== "undefined" && window.sessionStorage) {
    sessionStorage.setItem(key, value);
  }
};

/**
 * Gets a value from session storage by key
 * @param {string} key - The key to retrieve the value for
 * @returns {string|null} The stored value or null if not found
 */
export const getSessionStorageValue = (key: string) => {
  if (typeof window !== "undefined" && window.sessionStorage) {
    return sessionStorage.getItem(key);
  }
  return null;
};

/**
 * Clears a value from session storage by key
 * @param {string} key - The key to clear the value for
 */
export const clearSessionStorageValue = (key: string) => {
  if (typeof window !== "undefined" && window.sessionStorage) {
    sessionStorage.removeItem(key);
  }
};

/**
 * Clears all data from session storage
 */
export const clearSessionStorage = () => {
  if (typeof window !== "undefined" && window.sessionStorage) {
    sessionStorage.clear();
  }
};
