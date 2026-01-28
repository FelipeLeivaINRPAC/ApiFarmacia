import request from "supertest";
import { createApp } from "../src/server/app";
import { getMySqlPool } from "../src/application/database/initMySqlDatabase";
import type { Express } from "express";
import { Config } from "../src/config/Config";

let appInstance: Express | null = null;

export async function getTestApp(): Promise<Express> {
  if (!appInstance) {
    const url = `${Config.setup.api_base_url}:${Config.setup.port}/docs`;
    const database = await getMySqlPool();
    appInstance = await createApp(database, url);
  }

  return appInstance;
}

export function includeApiKey(app: Express) {
  return {
    get: (url: string) =>
      request(app)
        .get(url)
        .set("x-api-key", Config.external_services.api_authentication.api_key),

    post: (url: string) =>
      request(app)
        .post(url)
        .set("x-api-key", Config.external_services.api_authentication.api_key),
  };
}