import type { IDatabase } from "../../server/interfaces/database.js";

export async function initDatabase(environment: string): Promise<IDatabase> {
  switch (environment) {
    case "DEV": {
      const { initInMemoryDatabase } = await import("./initInMemoryDatabase.js");

      return {
        instance: await initInMemoryDatabase(),
        engine: "in_memory",
      };
    }

    case "QA":
    case "PROD": {
      const { initSqlServerDatabase } = await import("./initSqlServerDatabase.js");

      return {
        instance: await initSqlServerDatabase(),
        engine: "sql_server",
      };
    }

    default:
      throw new Error(`Unsupported environment: ${environment}`);
  }
}