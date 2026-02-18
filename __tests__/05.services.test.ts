import request from "supertest";
import type { TestCredential } from "./authHelper";
import { getTestApp, loginAllUsers } from "./authHelper";
import AES from "../src/infrastructure/security/AES";

describe("Services API - integration tests", () => {
  let tempObjects: string[] = [];
  const path = "/services";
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

  it("allows SUPER_ADMIN, ADMIN and USER read services", async () => {
     const rolesAllowed = users.filter(user => ['SUPER_ADMIN', 'ADMIN','USER'].includes(user.role));

    for (const credential of rolesAllowed) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);

      tempObjects = res.body.data;
    }
  });

  it("allows SUPER_ADMIN and ADMIN create a new service", async () => {
    const allowed = users.filter(user => ['SUPER_ADMIN','ADMIN'].includes(user.role));

    for (const credential of allowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .post(path)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
          name: `service_${uuid}`,
          roleId: AES.encrypt('1')
        });

      expect(res.status).toBe(201);
      expect(res.body.data).toHaveProperty("id");

      tempObjects.push(res.body.data.id);
    }
  });
  
  it("reject USER create a new service", async () => {
    const allowed = users.filter(user => ['USER'].includes(user.role));

    for (const credential of allowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .post(path)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
          name: `service_${uuid}`
        });

      expect(res.status).toBe(403);
    }
  });

  it("allows SUPER_ADMIN, ADMIN and USER update a service", async () => {
    const rolesAllowed = users.filter(user => ['SUPER_ADMIN', 'ADMIN','USER'].includes(user.role));

    for (const credential of rolesAllowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .put(`${path}/${tempObjects[0]}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({name: `name_${uuid}`});

      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe(`name_${uuid}`);
    }
  });
});