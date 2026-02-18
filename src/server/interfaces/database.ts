import type { InMemoryDatabase } from "../../application/database/initInMemoryDatabase.js";
import sql from "mssql";

export interface IDatabase {
    engine: 'in_memory' | 'sql_server';
    instance: InMemoryDatabase | sql.ConnectionPool;
}