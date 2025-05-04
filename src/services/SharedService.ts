import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class for shared functionality across the application
 */
class SharedService {
  /**
   * Sends a contact email to the server
   * @param {Object} params - The email parameters
   * @param {string} params.email - The email address of the sender
   * @param {string} params.reason - The reason for contact
   * @param {string} params.description - The detailed description of the contact reason
   * @returns {Promise<any>} The response data from the server
   * @throws {Error} If there is an error sending the email
   */
  async sendContactEmail({
    email,
    reason,
    description,
  }: {
    email: string;
    reason: string;
    description: string;
  }) {
    try {
      const response = await axiosInstance.post("/shared/send-contact-email/", {
        email,
        reason,
        description,
      });
      return response.data;
    } catch (err) {
      console.error("Error in sendContactEmail: ", err);
      throw err;
    }
  }
}

/**
 * Singleton instance of SharedService
 */
const sharedService = new SharedService();
export default sharedService;
