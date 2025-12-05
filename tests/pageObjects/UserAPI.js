import { apiClient } from "../helpers/apiClient.js";
import config from "../config/testConfig.js";

export default class UserAPI {
  constructor() {
    this.client = apiClient(config.API_URL);
  }

  async getUsers() {
    return await this.client.get("/users");
  }

  async createUser(data) {
    return await this.client.post("/users").send(data);
  }
}
