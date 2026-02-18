import request from "supertest";
import type { TestCredential } from "./authHelper";
import { getTestApp, loginAllUsers } from "./authHelper";

describe("Permissions API - integration tests", () => {
  const path = "/permissions";
  let app: any;
  let users: TestCredential[];

  beforeAll(async () => {
    app = await getTestApp();
    users = await loginAllUsers(app);
  });

  it("rejects requests without token", async () => {
    const res = await request(app).get(path);
    expect(res.status).toBe(401);
  });

  it("allows all authenticated users to list permissions", async () => {
    for (const user of users) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${user.token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    }
  });
});