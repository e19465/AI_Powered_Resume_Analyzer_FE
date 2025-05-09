"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useResponseHandler } from "./useResponseHandler";
import authService from "@/services/AuthService";
import { setValueToLocalStorage } from "@/utils/localStorage";
import {
  deleteStateCookie,
  setAuthCookie,
  setStateCookie,
} from "@/utils/cookieStorage";
import { AUTH_PAGE_URLS, DASHBOARD_PAGE_URLS } from "@/constants/pageUrls";
import { LOCAL_STORAGE_KEYS } from "@/constants/shared";
///////////////////////////////////////////////////////////////

/**
 * Hook to handle social authentication flow with OAuth providers
 * @param {string} provider - The social provider identifier (e.g. 'google-oauth2')
 * @returns {Object} Object containing socialAuthenticate function
 * @property {Function} socialAuthenticate - Function to handle the OAuth callback and authentication
 *
 * @example
 * ```tsx
 * const { socialAuthenticate } = useSocialAuthenticate('google-oauth2');
 *
 * Call in useEffect or event handler
 * await socialAuthenticate();
 * ```
 */
export const useSocialAuthenticate = (provider: string) => {
  const router = useRouter();
  const { handleError, handleSuccess } = useResponseHandler();
  const searchParams = useSearchParams();
  const state = searchParams.get("state");
  const code = searchParams.get("code");

  /**
   * Handles the social authentication flow after receiving OAuth callback
   * @returns {Promise<void>}
   * @description
   * 1. Validates state and code parameters from OAuth callback
   * 2. Sets state cookie for CSRF protection
   * 3. Calls social authentication endpoint with provider, state and code
   * 4. On success:
   *    - Sets authentication cookies and logged in state
   *    - Redirects to dashboard
   * 5. On failure:
   *    - Handles error and redirects to sign in page
   * 6. Always cleans up state cookie when done
   */
  const socialAuthenticate = async () => {
    if (!state || !code) {
      handleError({
        success: false,
        error: "Invalid state or code",
      });
      return;
    }

    try {
      setStateCookie(state);

      // Wait for 2 seconds to ensure the state cookie is set
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const response = await authService.socialAuthenticate({
        provider,
        state,
        code,
      });

      handleSuccess(response, "Logged in successfully");
      setValueToLocalStorage(LOCAL_STORAGE_KEYS.IS_LOGGED_IN, "true");
      setAuthCookie(response.access);
      router.push(DASHBOARD_PAGE_URLS.DASHBOARD);
    } catch (e: any) {
      handleError(e);
      router.push(AUTH_PAGE_URLS.SIGN_IN);
    } finally {
      deleteStateCookie();
    }
  };

  return { socialAuthenticate };
};
