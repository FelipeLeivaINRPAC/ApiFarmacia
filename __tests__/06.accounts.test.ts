import request from "supertest";
import type { TestCredential } from "./authHelper";
import { loginAllUsers, getTestApp } from "./authHelper";
import { Account } from "../src/domain/entities/account";

describe("Accounts API", () => {
  let tempObjects: Account[] = [];
  const path = "/accounts";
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

  it("allow to SUPER_ADMIN read all accounts", async () => {
    const allowed = users.filter(u => u.role === 'SUPER_ADMIN');

    for (const credential of allowed) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);

      tempObjects = res.body.data;
    }
  });

  it("reject to ADMIN and USER read all accounts", async () => {
    const allowed = users.filter(user => ['ADMIN','USER'].includes(user.role));

    for (const credential of allowed) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(403);
    }
  });

  it("allow to SUPER_ADMIN update a account", async () => {
    const allowed = users.filter(user => ['SUPER_ADMIN'].includes(user.role));

    for (const credential of allowed) {
      const res = await request(app)
        .put(`${path}/${tempObjects[0].id}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
            isActive: false
        });

      expect(res.status).toBe(200);
      expect(res.body.data.isActive).toBe(false);
    }
  });

  it("reject to ADMIN and USER update a account", async () => {
    const allowed = users.filter(user => ['ADMIN', 'USER'].includes(user.role));

    for (const credential of allowed) {
      const res = await request(app)
        .put(`${path}/${tempObjects[0].id}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
            isActive: false
        });

      expect(res.status).toBe(403);
    }
  });

  it("allow to SUPER_ADMIN delete a account", async () => {
    const allowed = users.filter(user => ['SUPER_ADMIN'].includes(user.role));

    for (const credential of allowed) {
      const res = await request(app)
        .delete(`${path}/${tempObjects[0].id}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({hardDelete: false});

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    }
  });

  it("reject to ADMIN and USER delete a account", async () => {
    const allowed = users.filter(user => ['ADMIN', 'USER'].includes(user.role));

    for (const credential of allowed) {
      const res = await request(app)
        .delete(`${path}/${tempObjects[0].id}`)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
    }
  });
});