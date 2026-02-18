import sql from "mssql";
import { Config } from "../../config/Config.js";
import { messages } from "../../config/validationMessages.js";

let pool: sql.ConnectionPool | null = null;

export async function initSqlServerDatabase(): Promise<sql.ConnectionPool> {
  if (!Config.sql_server) {
    throw new Error(messages.response.errors.sql_server.no_configuration);
  }

  try {
    pool = await sql.connect({
      user: Config.sql_server.user,
      password: Config.sql_server.password,
      server: Config.sql_server.server,
      database: Config.sql_server.database,
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    });

    return pool;

  } catch (error: unknown) {
    console.error(error);

    throw new Error(
      messages.response.errors.sql_server.no_connection,
      { cause: error }
    );
  }
}