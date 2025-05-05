import axios from "axios";
import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class handling authentication-related operations
 * @class AuthService
 */
class AuthService {
  /**
   * Authenticates a user with their email and password
   * @param {Object} params - The login parameters
   * @param {string} params.email - User's email address
   * @param {string} params.password - User's password
   * @returns {Promise<any>} Response data containing authentication tokens
   * @throws {Error} If login request fails
   */
  async login({ email, password }: { email: string; password: string }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-auth/jwt/create/`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Logs out the currently authenticated user
   * @returns {Promise<any>} Response data from logout endpoint
   * @throws {Error} If logout request fails
   */
  async logout() {
    try {
      const response = await axiosInstance.post("/user-auth/logout/");
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Refreshes the authentication tokens using refresh token stored in cookies
   * @returns {Promise<any>} Response data containing new authentication tokens
   * @throws {Error} If token refresh request fails
   */
  async refreshTokens() {
    try {
      console.log("Refreshing tokens...");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-auth/jwt/refresh/`,
        null,
        {
          withCredentials: true, // Ensure cookies are included in the refresh request.
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Authenticates a user using social login credentials
   * @param {Object} params - The parameters for social authentication
   * @param {string} params.code - The authorization code returned from the OAuth provider
   * @param {string} params.state - The state parameter for CSRF protection
   * @param {string} params.provider - The social provider identifier (e.g. 'google-oauth2')
   * @returns {Promise<any>} Response data containing authentication tokens
   * @throws {Error} If social authentication request fails
   */
  async socialAuthenticate({
    provider,
    state,
    code,
  }: {
    provider: string;
    state: string;
    code: string;
  }) {
    try {
      const response = await axios.post(
        `${
          process.env.NEXT_PUBLIC_BACKEND_URL
        }/social-auth/o/${provider}/?state=${encodeURIComponent(
          state
        )}&code=${encodeURIComponent(code)}`,
        null,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Gets the authentication URL for a social login provider
   * @param {Object} params - The parameters for getting the social auth URL
   * @param {string} params.provider - The social provider identifier (e.g. 'google-oauth2')
   * @param {string} params.provider_name - The name of the provider for the redirect URL
   * @returns {Promise<any>} Response data containing the social authentication URL
   * @throws {Error} If request to get social auth URL fails
   */
  async getSocialAuthUrl({
    provider,
    provider_name,
  }: {
    provider: string;
    provider_name: string;
  }) {
    const redirect = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/auth/${provider_name}`;
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/social-auth/o/${provider}/?redirect_uri=${redirect}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }
}

const authService = new AuthService();
export default authService;
