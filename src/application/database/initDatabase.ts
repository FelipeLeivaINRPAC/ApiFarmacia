import { Config } from "../../config/Config.js";
import type { Pool } from "mysql2/promise";

export async function initDatabase(
  engine = Config.database.engine
): Promise<Pool> {
  switch (engine) {
    case "mysql": {
      const { createMySqlConnection } = await import(
        "../../infrastructure/persistence/mysql/MySqlConnection.js"
      );
      return createMySqlConnection();
    }

    default:
      throw new Error(`Unsupported database engine: ${engine}`);
  }
}