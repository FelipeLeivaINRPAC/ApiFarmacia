import mysql from "mysql2/promise";
import { Config } from "../../../config/Config.js";

let pool: mysql.Pool | null = null;

export async function createMySqlConnection() {
  if (!pool) {
    pool = mysql.createPool({
      host: Config.database.mysql.host,
      user: Config.database.mysql.user,
      password: Config.database.mysql.password,
      database: Config.database.mysql.database,
      waitForConnections: true,
      connectionLimit: 10
    });
  }

  return pool;
}