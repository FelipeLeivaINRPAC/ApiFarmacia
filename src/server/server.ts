import dotenv from "dotenv";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({
  path: resolve(__dirname, "../../.env"),
});

async function bootstrap() {
  const { Config } = await import("../config/Config.js");
  const { createApp } = await import("./app.js");
  const { initDatabase } = await import("../application/database/databaseFactory.js");

  const database = await initDatabase(Config.setup.environment);

  const url = `${Config.setup.api_base_url}:${Config.setup.port}`;
  const app = await createApp(database, `${url}/docs`, Config.setup.environment);

  app.listen(Config.setup.port, () => {
    console.log(`✅ API running at ${url}`);
  });
}

bootstrap().catch((err) => {
  console.error("❌ Failed to start server");
  console.error(err);
  process.exit(1);
});