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
   * Registers a new user with the provided email and password
   * @param {Object} params - The registration parameters
   * @param {string} params.email - User's email address
   * @param {string} params.password - User's password
   * @param {string} params.re_password - User's password confirmation
   * @returns {Promise<any>} Response data containing authentication tokens
   * @throws {Error} If registration request fails
   */
  async register({
    email,
    password,
    re_password,
  }: {
    email: string;
    password: string;
    re_password: string;
  }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-account/users/`,
        { email, password, re_password },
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
   * Sends an activation email to the user
   * @param {Object} params - The parameters for sending the activation email
   * @param {string} params.email - User's email address
   * @returns {Promise<any>} Response data from the activation email endpoint
   * @throws {Error} If sending the activation email request fails
   */
  async sendActivationEmail({ email }: { email: string }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-account/users/resend_activation/`,
        { email },
        { withCredentials: true }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Sends a forgot password email to the user
   * @param {Object} params - The parameters for sending the forgot password email
   * @param {string} params.email - User's email address
   * @returns {Promise<any>} Response data from the forgot password email endpoint
   * @throws {Error} If sending the forgot password email request fails
   */
  async forgotPassword({ email }: { email: string }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-account/users/reset_password/`,
        { email },
        { withCredentials: true }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Resets a user's password using a reset token
   * @param {Object} params - The parameters for resetting the password
   * @param {string} params.uid - The user's unique identifier
   * @param {string} params.token - The reset token
   * @param {string} params.new_password - The new password
   * @param {string} params.re_new_password - The new password confirmation
   * @returns {Promise<any>} Response data from the reset password endpoint
   * @throws {Error} If resetting the password request fails
   */
  async resetPassword({
    uid,
    token,
    new_password,
    re_new_password,
  }: {
    uid: string;
    token: string;
    new_password: string;
    re_new_password: string;
  }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-account/users/reset_password_confirm/`,
        { uid, token, new_password, re_new_password },
        { withCredentials: true }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Activates a user's account using a uid and token
   * @param {Object} params - The parameters for activating the account
   * @param {string} params.uid - The user's unique identifier
   * @param {string} params.token - The activation token
   * @returns {Promise<any>} Response data from the activate account endpoint
   * @throws {Error} If activating the account request fails
   */
  async activateAccount({ uid, token }: { uid: string; token: string }) {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user-account/users/activation/`,
        { uid, token },
        { withCredentials: true }
      );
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
