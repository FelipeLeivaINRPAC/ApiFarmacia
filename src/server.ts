import dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(process.cwd(), ".env") });

import { Config } from "./config/Config.js";

async function bootstrap() {
  const { CreateApp } = await import("./bootstrap/app.js");
  
  const baseUrl = Config.setup.api_base_url;
  const port = Config.setup.port;
  const url = `${baseUrl}:${port}`;
  const env = Config.setup.environment;
  const urlDocs = `${url}/docs`;
  const app = await CreateApp(env, urlDocs);


  app.listen(port, () => {
    console.log(`✅ API running on port ${url}`);
  });
}

bootstrap().catch(err => {
  console.error("❌ Failed to start server");
  console.error(err);
  process.exit(1);
});
