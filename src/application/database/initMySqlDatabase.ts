import mysql from "mysql2/promise";
import { Config } from "../../config/Config.js";
import { messages } from "../../config/validationMessages.js";

let pool: mysql.Pool | null = null;

export function getMySqlPool(): mysql.Pool {
  if (!pool) {
    if (!Config.mysql) {
      throw new Error(messages.response.errors.my_sql.no_configuration);
    }

    pool = mysql.createPool({
      host: Config.mysql.host,
      user: Config.mysql.user,
      password: Config.mysql.password,
      database: Config.mysql.database,
      waitForConnections: true,
      connectionLimit: 10,
    });
  }

  return pool;
}

export async function closeMySqlPool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}