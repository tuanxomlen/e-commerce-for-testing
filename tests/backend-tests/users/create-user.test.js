import UserAPI from "../../pageObjects/UserAPI.js";

describe("API TEST - Users (create)", () => {
  const userApi = new UserAPI();

  test("POST /users → should create user", async () => {
    const newUser = {
      name: "Test User",
      email: `test${Date.now()}@example.com`
    };

    const res = await userApi.createUser(newUser);

    expect(res.status === 201 || res.status === 200).toBeTruthy();
    // nếu trả về object user
    expect(res.body).toBeDefined();
  });
});
