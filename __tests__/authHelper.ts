import request from "supertest";
import { createApp } from "../src/server/app";
import type { Express } from "express";
import { Config } from "../src/config/Config";
import { initDatabase } from '../src/application/database/databaseFactory.js';

export interface TestCredential {
  role: string;
  email: string;
  password: string;
  token?: string;
};

export async function getTestApp(): Promise<Express> {
  const url = `${Config.setup.api_base_url}:${Config.setup.port}/docs`;
  const database = await initDatabase('DEV');

  return createApp(database, url, 'DEV');
}

export async function loginAllUsers(app: Express): Promise<TestCredential[]> {
  const users: TestCredential[] = [];

  const testUsers: TestCredential[] = [
    { role: "SUPER_ADMIN", email: "superadmin@inrpac.cl", password: "123456", token: "" },
    { role: "ADMIN", email: "admin@inrpac.cl", password: "123456", token: "" },
    { role: "USER", email: "user@inrpac.cl", password: "123456", token: "" },
  ];

  for (const user of testUsers) {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: user.email, password: user.password });

    if (!res.body?.data?.accessToken) {
      throw new Error(`Login failed for ${user.role}`);
    }

    users.push({
      ...user,
      token: res.body.data.accessToken
    });
  }

  return users;
}