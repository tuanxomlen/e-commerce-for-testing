import { apiClient } from "../helpers/apiClient.js";
import config from "../config/testConfig.js";

class ProductAPI {
  constructor() {
    this.client = apiClient(config.API_URL);
  }

  async getProducts() {
    return await this.client.get("/products");
  }

  async createProduct(data) {
    return await this.client.post("/products").send(data);
  }
}

export default ProductAPI;
