import {
  SOCIAL_AUTH_PROVIDER_NAMES,
  SOCIAL_AUTH_PROVIDERS,
} from "@/constants/shared";
import authService from "@/services/AuthService";
import { toast } from "react-toastify";
///////////////////////////////////////////////////////////////

/**
 * Initiates social login flow for a given provider by redirecting to authorization URL
 * @param {string} provider - The social provider identifier (e.g. 'google-oauth2')
 * @param {string} provider_name - The name of the provider for the redirect URL
 * @returns {Promise<void>}
 * @throws {Error} If getting social auth URL fails
 */
export const continueWithSocialLogin = async (
  provider: string,
  provider_name: string
) => {
  try {
    const response = await authService.getSocialAuthUrl({
      provider,
      provider_name,
    });

    if (typeof window !== "undefined") {
      window.location.replace(response.authorization_url);
    }
  } catch (e: any) {
    toast.error("Failed to continue with social login");
    console.log("Social login failed", e);
  }
};

/**
 * Initiates Google OAuth login flow by calling continueWithSocialLogin
 * Uses google-oauth2 as provider and google as provider_name
 * @returns {Promise<void>}
 * @throws {Error} If Google login flow fails
 */
export const contiueWithGoogleLogin = async () => {
  try {
    await continueWithSocialLogin(
      SOCIAL_AUTH_PROVIDERS.GOOGLE,
      SOCIAL_AUTH_PROVIDER_NAMES.GOOGLE
    );
  } catch (e: any) {
    throw e;
  }
};

// Example How to use - If facebook login enabled
// export const contiueWithFacebookLogin = async () => {
//   try {
//     await continueWithSocialLogin("facebook", "facebook");
//   } catch (e: any) {
//     throw e;
//   }
// };
