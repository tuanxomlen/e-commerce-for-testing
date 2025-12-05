const request = require("supertest");

const API_URL = "http://ecommerce_backend:4000"; 
// ⚠ tên service trong docker-compose + port backend

describe("API TEST - Users", () => {
  test("GET /users → should return list of users", async () => {
    const res = await request(API_URL).get("/users");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
