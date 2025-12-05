import { apiClient } from "../helpers/apiClient.js";
import config from "../config/testConfig.js";

class AuthAPI {
  constructor() {
    this.client = apiClient(config.API_URL);
  }

  async login(email, password) {
    return await this.client
      .post("/login")
      .send({ email, password });
  }
}

export default AuthAPI;
