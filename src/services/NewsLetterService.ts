import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class handling newsletter subscription operations
 * @class NewsLetterService
 */
class NewsLetterService {
  /**
   * Sends a subscription confirmation link to the provided email address
   * @param {string} email - Email address to send subscription link to
   * @returns {Promise<any>} Response data from send subscription link endpoint
   * @throws {Error} If sending subscription link request fails
   */
  async sendSubscriptionEmailLink(email: string) {
    try {
      const response = await axiosInstance.post(
        "/newsletter/send-subscribe-link/",
        {
          email,
        }
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Subscribes a user to the newsletter using a token and email
   * @param {string} token - Subscribe token to validate the request
   * @param {string} email - Email address to subscribe
   * @returns {Promise<any>} Response data from subscribe endpoint
   * @throws {Error} If subscribe request fails
   */
  async subscribeToNewsLetter(token: string, email: string) {
    try {
      const response = await axiosInstance.post("/newsletter/subscribe/", {
        token,
        email,
      });
      return response.data;
    } catch (err) {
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
      const response = await axiosInstance.delete(
        `/newsletter/unsubscribe/${token}/`
      );
      return response.data;
    } catch (err) {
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
      throw err;
    }
  }
}

const newsLetterService = new NewsLetterService();
export default newsLetterService;
