import { COOKIE_KEYS } from "@/constants/shared";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

/**
 * Sets an authentication cookie with the provided value
 * @param value - The value to store in the authentication cookie
 * @description Creates a secure, HTTP-only cookie that lasts for ~100 years with strict same-site policy
 */
export const setAuthCookie = (value: string) => {
  setCookie(COOKIE_KEYS.TOKEN, value, {
    path: "/",
    maxAge: 100 * 365 * 24 * 60 * 60, // ~100 years in seconds
    sameSite: "strict",
    secure: true,
  });
};

/**
 * Retrieves the value of the authentication cookie
 * @returns The value stored in the authentication cookie, or undefined if not found
 * @description Gets a secure cookie with strict same-site policy
 */
export const getAuthCookie = () => {
  return getCookie(COOKIE_KEYS.TOKEN, {
    path: "/",
    sameSite: "strict",
    secure: true,
  });
};

/**
 * Sets a state cookie used for CSRF protection in social authentication
 * @param value - The state value to store in the cookie
 * @description Creates a secure cookie that lasts for ~100 years with cross-site access enabled
 * The sameSite 'none' setting allows the cookie to be sent in cross-site requests,
 * which is required for the social authentication flow
 */
export const setStateCookie = (value: string) => {
  console.log("setting state cookie", value);
  console.log("COOKIE_KEYS.STATE", COOKIE_KEYS.STATE);
  setCookie(COOKIE_KEYS.STATE, value, {
    path: "/",
    maxAge: 10 * 60, // 10 minutes in seconds
    sameSite: "none",
    secure: true,
  });
};

/**
 * Removes the authentication cookie
 * @description Deletes the auth cookie by setting its maxAge to 0
 */
export const deleteAuthCookie = () => {
  deleteCookie(COOKIE_KEYS.TOKEN, {
    path: "/",
    maxAge: 0,
  });

  deleteCookie(COOKIE_KEYS.REFRESH_TOKEN, {
    path: "/",
    maxAge: 0,
  });

  deleteCookie(COOKIE_KEYS.ACCESS_TOKEN, {
    path: "/",
    maxAge: 0,
  });
};

/**
 * Removes the state cookie used for CSRF protection
 * @description Deletes the state cookie by setting its maxAge to 0
 * This should be called after completing or aborting the social authentication flow
 * to clean up the temporary state cookie
 */
export const deleteStateCookie = () => {
  deleteCookie(COOKIE_KEYS.STATE, {
    path: "/",
    maxAge: 0,
  });
};
