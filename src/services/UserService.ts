import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class handling user account operations
 * @class UserService
 */
class UserService {
  /**
   * Sends an account activation email to the specified email address
   * @param {string} email - Email address to send activation link to
   * @returns {Promise<any>} Response data from activation email endpoint
   * @throws {Error} If sending activation email fails
   */
  async sendActivationEmail(email: string) {
    try {
      const response = await axiosInstance.post(
        "/user-account/users/resend_activation/",
        {
          email,
        }
      );
      return response.data;
    } catch (err) {
      console.error("Error in sendActivationEmail: ", err);
      throw err;
    }
  }

  /**
   * Activates a user account using activation tokens
   * @param {Object} params - The activation parameters
   * @param {string} params.uid - User ID token for activation
   * @param {string} params.token - Activation token
   * @returns {Promise<any>} Response data from activation endpoint
   * @throws {Error} If account activation fails
   */
  async activateAccount({ uid, token }: { uid: string; token: string }) {
    try {
      const response = await axiosInstance.post(
        "/user-account/users/activation/",
        { uid, token }
      );
      return response.data;
    } catch (err) {
      console.error("Error in activateAccount: ", err);
      throw err;
    }
  }

  /**
   * Initiates password reset process for specified email
   * @param {string} email - Email address for password reset
   * @returns {Promise<any>} Response data from password reset endpoint
   * @throws {Error} If password reset request fails
   */
  async resetPassword(email: string) {
    try {
      const response = await axiosInstance.post(
        "/user-account/users/reset_password/",
        { email }
      );
      return response.data;
    } catch (err) {
      console.error("Error in resetPassword: ", err);
      throw err;
    }
  }

  /**
   * Retrieves current user's account details
   * @returns {Promise<any>} Response data containing user account details
   * @throws {Error} If fetching account details fails
   */
  async getAccountDetails() {
    try {
      const response = await axiosInstance.get("/user-account/users/me/");
      return response.data;
    } catch (err) {
      console.error("Error in getAccountDetails: ", err);
      throw err;
    }
  }

  /**
   * Confirms password reset with new password
   * @param {Object} params - The password reset confirmation parameters
   * @param {string} params.uid - User ID token for reset
   * @param {string} params.token - Password reset token
   * @param {string} params.new_password - New password
   * @param {string} params.re_new_password - New password confirmation
   * @returns {Promise<any>} Response data from password reset confirmation endpoint
   * @throws {Error} If password reset confirmation fails
   */
  async confirmPasswordReset({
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
      const response = await axiosInstance.post(
        "/user-account/users/reset_password_confirm/",
        { uid, token, new_password, re_new_password }
      );
      return response.data;
    } catch (err) {
      console.error("Error in confirmPasswordReset: ", err);
      throw err;
    }
  }
}

/**
 * Singleton instance of UserService
 */
const userService = new UserService();
export default userService;
