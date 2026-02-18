
import request from "supertest";
import type { TestCredential } from "./authHelper";
import { loginAllUsers, getTestApp } from "./authHelper";

describe("Authentication API - integration tests", () => {
  let refreshTokens: string[] = [];
  let app: any;
  let users: TestCredential[];

  beforeAll(async () => {
    app = await getTestApp();
    users = await loginAllUsers(app);
  });

  it("rejects fake credentials", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({
        email: "any_email@test.com",
        password: "set_your_password",
      });

    expect([401, 404]).toContain(res.status);
  });


  it("authenticates valid users and returns tokens", async () => {
    for (const user of users) {
      const res = await request(app)
        .post("/auth/login")
        .send({
          email: user.email,
          password: user.password,
        });

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveProperty("accessToken");
      expect(res.body.data).toHaveProperty("refreshToken");

      refreshTokens.push(res.body.data.refreshToken);
    }

    expect(refreshTokens.length).toBe(users.length);
  });


  it("refreshes access token for valid refresh tokens", async () => {
    for (const token of refreshTokens) {
      const res = await request(app)
        .post("/auth/refresh")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveProperty("accessToken");
    }
  });
});