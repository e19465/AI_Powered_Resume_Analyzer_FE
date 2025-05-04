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
      const response = await axiosInstance.post("/user-auth/jwt/create/", {
        email,
        password,
      });
      return response.data;
    } catch (err) {
      console.error("Error in login: ", err);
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
      console.error("Error in logout: ", err);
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
      console.error("Error in refreshTokens: ", err);
      throw err;
    }
  }
}

const authService = new AuthService();
export default authService;
