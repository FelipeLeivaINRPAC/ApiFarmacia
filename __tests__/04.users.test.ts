import request from "supertest";
import type { TestCredential } from "./authHelper";
import { loginAllUsers, getTestApp } from "./authHelper";
import AES from "../src/infrastructure/security/AES";

describe("Users API - integration tests", () => {
  let tempObjects: string[] = [];
  const path = "/users";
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

  it("allow to SUPER_ADMIN, ADMIN and USER roles read users", async () => {
    for (const credential of users) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    }
  });

  it("allows SUPER_ADMIN and ADMIN create a new user", async () => {
    const rolesAllowed = users.filter(user => ['SUPER_ADMIN','ADMIN'].includes(user.role));

    for (const credential of rolesAllowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .post(path)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
          rut: uuid,
          dv: "1",
          name: `Name ${uuid}`,
          firstLastname: `FirstLastname ${uuid}`,
          secondLastname: `SecondLastname ${uuid}`,
          email: `email_${uuid}@test.com`,
          password: "123456",
          birthdate: new Date().toISOString(),
          roleId: AES.encrypt('3')
        });

      expect(res.status).toBe(201);
      expect(res.body.data).toHaveProperty("id");

      tempObjects.push(res.body.data.id);
    }
  });

  it("rejects the role User create a user", async () => {
    const credential = users.find(user => user.role === 'USER');

    const res = await request(app)
      .post(path)
      .set("Authorization", `Bearer ${credential?.token}`)
      .send({
        rut: 123,
        dv: "1",
        name: "Fail",
        firstLastname: "Fail",
        secondLastname: "Fail",
        email: "fail@test.com",
        password: "123456",
        birthdate: new Date().toISOString(),
      });

    expect(res.status).toBe(403);
  });

  it("allow to SUPER_ADMIN, ADMIN and USER update a user", async () => {
    const rolesAllowed = users.filter(user => ['SUPER_ADMIN','ADMIN', 'USER'].includes(user.role));

    for (const credential of rolesAllowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .put(`${path}/${tempObjects[0]}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({
            name: `Name ${uuid}`
        });

      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe(`Name ${uuid}`);
    }
  });
});