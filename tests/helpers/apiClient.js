import request from "supertest";

export const apiClient = (baseURL) => {
  return request(baseURL);
};
