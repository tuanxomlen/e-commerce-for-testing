import UserAPI from "../../pageObjects/UserAPI.js";

describe("API TEST - Users", () => {
  const userApi = new UserAPI();

  test("GET /users → should return list of users", async () => {
    const res = await userApi.getUsers();
    // nếu backend không có endpoint /users -> test sẽ báo 404
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
