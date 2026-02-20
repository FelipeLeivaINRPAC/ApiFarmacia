import type { Pool } from "mysql2/promise";
import type { CategoryWarehouseRepository } from "../../../domain/categoryWarehouse/CategoryWarehouseRepository.js";
import type { CategoryWarehouse } from "../../../domain/categoryWarehouse/CategoryWarehouse.js";
import type { CategoryWarehouseRow } from "./entities/categoryWarehouse/CategoryWarehouseRow.js";
import { CategoryWarehouseMapper } from "./mappers/CategoryWarehouseMapper.js";

export class CategoryWarehouseMysqlRepository implements CategoryWarehouseRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<CategoryWarehouse[]> {
    const [rows] = await this.pool.query<CategoryWarehouseRow[]>(
      ` SELECT
          codigo_tipo_bodega,
          nombre_tipo_bodega,
          codigo_estado
        FROM
          TIPO_BODEGA;
      `
    );

    return rows.map(row => CategoryWarehouseMapper.toDomain(row));
  }

  async getById(id: number): Promise<CategoryWarehouse | null> {
    const [rows] = await this.pool.query<CategoryWarehouseRow[]>(
      ` SELECT
          codigo_tipo_bodega,
          nombre_tipo_bodega,
          codigo_estado
        FROM
          TIPO_BODEGA
        WHERE
          codigo_tipo_bodega = ?
      `,
      [id]
    );

    if (!rows.length) return null;

    return CategoryWarehouseMapper.toDomain(rows[0]);
  }
}