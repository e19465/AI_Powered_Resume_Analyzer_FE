import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class handling newsletter subscription operations
 * @class NewsLetterService
 */
class NewsLetterService {
  /**
   * Subscribes an email address to the newsletter
   * @param {string} email - Email address to subscribe
   * @returns {Promise<any>} Response data from subscription endpoint
   * @throws {Error} If subscription request fails
   */
  async subscribeToNewsLetter(email: string) {
    try {
      const response = await axiosInstance.post("/newsletter/subscribe/", {
        email,
      });
      return response.data;
    } catch (err) {
      console.error("Error in subscribeToNewsLetter: ", err);
      throw err;
    }
  }

  /**
   * Sends an unsubscribe link to the provided email address
   * @param {string} email - Email address to send unsubscribe link to
   * @returns {Promise<any>} Response data from send unsubscribe link endpoint
   * @throws {Error} If sending unsubscribe link request fails
   */
  async sendUnsubscribeLinkEmail(email: string) {
    try {
      const response = await axiosInstance.post(
        "/newsletter/send-unsubscribe-link/",
        {
          email,
        }
      );
      return response.data;
    } catch (err) {
      console.error("Error in sendUnsubscribeEmail: ", err);
      throw err;
    }
  }

  /**
   * Unsubscribes a user from the newsletter using a token
   * @param {string} token - Unsubscribe token to validate the request
   * @returns {Promise<any>} Response data from unsubscribe endpoint
   * @throws {Error} If unsubscribe request fails
   */
  async unsubscribeFromNewsLetter(token: string) {
    try {
      const response = await axiosInstance.post("/newsletter/unsubscribe/", {
        token,
      });
      return response.data;
    } catch (err) {
      console.error("Error in unsubscribeFromNewsLetter: ", err);
      throw err;
    }
  }

  /**
   * Retrieves a list of all newsletter subscribers
   * @returns {Promise<any>} Response data containing list of subscribers
   * @throws {Error} If fetching subscribers request fails
   */
  async getNewsLetterSubscribers() {
    try {
      const response = await axiosInstance.get("/newsletter/get-subscribers/");
      return response.data;
    } catch (err) {
      console.error("Error in getNewsLetterSubscribers: ", err);
      throw err;
    }
  }
}

const newsLetterService = new NewsLetterService();
export default newsLetterService;
