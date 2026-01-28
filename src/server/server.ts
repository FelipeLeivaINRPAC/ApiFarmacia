// src/server/server.ts
import dotenv from 'dotenv';
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({
  path: resolve(__dirname, "../../.env"),
});

const { Config } = await import('../config/Config.js');
const { createApp } = await import('./app.js');

const { getMySqlPool } = await import('../application/database/initMySqlDatabase.js');
const database = await getMySqlPool();

const url = `${Config.setup.api_base_url}:${Config.setup.port}`;
const app = await createApp(database, `${url}/docs`);

app.listen(Config.setup.port, () => {
  console.log(
    `YOUR API IS RUNNING IN ${url}`
  );
});