import request from "supertest";
import type { TestCredential } from "./authHelper";
import { loginAllUsers, getTestApp } from "./authHelper";

describe("Roles API - integration tests", () => {
  let tempObjects: string[] = [];
  const path = "/roles";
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

  it("allows all authenticated users to get roles", async () => {
    for (const credential of users) {
      const res = await request(app)
        .get(path)
        .set("Authorization", `Bearer ${credential.token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    }
  });

  it("allows SUPER_ADMIN and ADMIN to create a role", async () => {
    const rolesAllowed = users.filter(user => ['SUPER_ADMIN','ADMIN'].includes(user.role));

    for (const credential of rolesAllowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .post(path)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({ 
          name: `Integration role (${credential.role}) ${uuid}`,
          description: 'Test description'
        });

      expect(res.status).toBe(201);
      expect(res.body.data).toHaveProperty("id");

      tempObjects.push(res.body.data.id);
    }
  });

  it("rejects User on role creation", async () => {
    const credential = users.find(user => user.role === 'USER');

    const res = await request(app)
      .post(path)
      .set("Authorization", `Bearer ${credential?.token}`)
      .send({ name: "forbidden role" });

    expect(res.status).toBe(403);
  });

  it("allows SUPER_ADMIN and ADMIN to update a role", async () => {
    const rolesAllowed = users.filter(user => ['SUPER_ADMIN','ADMIN'].includes(user.role));

    for (const credential of rolesAllowed) {
      const uuid = Math.floor(Math.random() * 10 ** 5);

      const res = await request(app)
        .put(`${path}/${tempObjects[0]}`)
        .set("Authorization", `Bearer ${credential.token}`)
        .send({ name: `updated by ${credential.role} ${uuid}` });

      expect(res.status).toBe(200);
      expect(res.body.data.name).toContain("updated");
    }
  });

  it("rejects User on role update", async () => {
    const credential = users.find(user => user.role === 'USER');

    const res = await request(app)
      .put(`${path}/${tempObjects[0]}`)
      .set("Authorization", `Bearer ${credential?.token}`)
      .send({ name: "hacker update" });

    expect(res.status).toBe(403);
  });

  it("rejects ADMIN and User delete a role", async () => {
    const rolesAllowed = users.filter(user => ['ADMIN','USER'].includes(user.role));

    for (const credential of rolesAllowed) {
      const res = await request(app)
        .delete(`${path}/${tempObjects[0]}`)
        .set("Authorization", `Bearer ${credential?.token}`);

      expect(res.status).toBe(403);
    }
  });

  it("allows only SUPER_ADMIN delete a role", async () => {
    const credential = users.find(user => user.role === 'SUPER_ADMIN');

    const res = await request(app)
      .delete(`${path}/${tempObjects[0]}`)
      .set("Authorization", `Bearer ${credential?.token}`);

    expect(res.status).toBe(200);
  });
});