import axiosInstance from "../interceptors/jwtInterceptor";
///////////////////////////////////////////////////////////////

interface Feature {
  text: string;
}

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: Feature[];
  notes: string;
  popular: boolean;
}

///////////////////////////////////////////////////////////////

/**
 * Service class for pricing functionality
 */
class PricingService {
  /**
   * Get the pricing information
   * @returns {Promise<any>} The pricing information
   * @throws {Error} If there is an error getting the pricing
   */
  async getAllPricing() {
    try {
      const response = await axiosInstance.get("/pricing/list/");
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Get the pricing information
   * @returns {Promise<any>} The pricing information
   * @throws {Error} If there is an error getting the pricing
   */
  async getPricingById(id: string) {
    try {
      const response = await axiosInstance.get(`/pricing/detail/${id}/`);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Create a new pricing tier
   * @param {PricingTier} data - The pricing tier data
   * @returns {Promise<any>} The created pricing tier
   * @throws {Error} If there is an error creating the pricing tier
   */
  async createPricing(data: PricingTier) {
    try {
      const response = await axiosInstance.post("/pricing/create/", data);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Update a pricing tier
   * @param {number} id - The id of the pricing tier
   * @param {PricingTier} data - The pricing tier data
   * @returns {Promise<any>} The updated pricing tier
   * @throws {Error} If there is an error updating the pricing tier
   */
  async updatePricing(id: number, data: PricingTier) {
    try {
      const response = await axiosInstance.put(`/pricing/update/${id}/`, data);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  /**
   * Delete a pricing tier
   * @param {number} id - The id of the pricing tier
   * @returns {Promise<any>} The deleted pricing tier
   * @throws {Error} If there is an error deleting the pricing tier
   */
  async deletePricing(id: number) {
    try {
      const response = await axiosInstance.delete(`/pricing/delete/${id}/`);
      return response.data;
    } catch (err) {
      throw err;
    }
  }
}

/**
 * Singleton instance of SharedService
 */
const pricingService = new PricingService();
export default pricingService;
