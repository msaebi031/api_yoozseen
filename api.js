import axios from "axios";

/**
 * Api is a class that acts as a wrapper for making HTTP requests to your Express server.
 * Each method corresponds to an action (e.g., getuser, updateuser, getproduct, addorder).
 */
class Api {
  /**
   * @param {string} baseURL - The base URL of your API (e.g., https://yooz.msaebi.ir/api)
   */
  constructor(baseURL = "https://yooz.msaebi.ir/api") {
    this.client = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Get user data by Telegram ID
   * @param {string | number} id - Telegram ID of the user
   * @returns {Promise<Object>}
   */
  async getUser(id) {
    if (!id) throw new Error("User ID is required");
    const response = await this.client.post("/", {
      query: "getuser",
      id,
    });
    return response.data;
  }

  /**
   * Update user data
   * @param {string | number} id - Telegram ID
   * @param {Object} data - Data to update
   * @returns {Promise<Object>}
   */
  async updateUser(id, data) {
    if (!id || !data) throw new Error("Both ID and data are required");
    const response = await this.client.post("/", {
      query: "updateuser",
      id,
      data,
    });
    return response.data;
  }

  /**
   * Get product list
   * @returns {Promise<Object>}
   */
  async getProduct() {
    const response = await this.client.post("/", {
      query: "getproduct",
    });
    return response.data;
  }

  /**
   * Add order
   * @param {Object} options
   * @param {string} options.type - Order type
   * @param {string | number} options.telegram_id - User's Telegram ID
   * @param {string} options.link - Product/service link
   * @param {number} options.count - Count of product/service
   * @param {number} options.price - Price of order
   * @returns {Promise<Object>}
   */
  async addOrder({ type, telegram_id, link, count, price }) {
    if (!type || !telegram_id || !link || !count || !price) {
      throw new Error("All fields are required");
    }

    const response = await this.client.post("/", {
      query: "addorder",
      type,
      telegram_id,
      link,
      count,
      price,
    });
    return response.data;
  }
}

export default Api;
