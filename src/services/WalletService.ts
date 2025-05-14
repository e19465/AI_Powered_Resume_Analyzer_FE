import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

/**
 * Service class for wallet functionality
 */
class WalletService {
  /**
   * Get the available credits in the user's wallet with resume count, price per resume (for now)
   *
   * @returns {Promise<number>} The available credits
   * @throws {Error} If there is an error fetching the credits
   */
  async getWalltetBalanceAndDetails() {
    try {
      const response = await axiosInstance.get(
        "/wallet/credits/available-count/"
      );
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Get the user's plan details
   *
   * @returns {Promise<number>} The user's plan details
   * @throws {Error} If there is an error fetching the user's plan details
   */
  async getUserPlanDetails() {
    try {
      const response = await axiosInstance.get("/wallet/plans/user-plan/");
      return response.data;
    } catch (err) {
      throw err;
    }
  }
}

/**
 * Singleton instance of SharedService
 */
const walletService = new WalletService();
export default walletService;
