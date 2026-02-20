import type { Pool } from "mysql2/promise";
import type { WarehouseRepository } from "../../../domain/warehouse/WarehouseRepository.js";
import { Warehouse } from "../../../domain/warehouse/Warehouse.js";
import { WarehouseMapper } from "./mappers/WarehouseMapper.js";
import type { WarehouseRow } from "./entities/warehouse/WarehouseRow.js";

export class WarehouseMysqlRepository implements WarehouseRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<Warehouse[]> {
    const [rows] = await this.pool.query<WarehouseRow[]>(
      `SELECT
        codigo_bodega,
        codigo_servicio_clinico,
        codigo_tipo_bodega,
        nombre_bodega,
        codigo_bodega_int,
        codigo_estado,
        crea_articulo
      FROM
        BODEGA;
      `
    );

    return rows.map(row => WarehouseMapper.toDomain(row));
  }

  async getById(id: number): Promise<Warehouse | null> {
    const [rows] = await this.pool.query<WarehouseRow[]>(
      `SELECT
        codigo_bodega,
        codigo_servicio_clinico,
        codigo_tipo_bodega,
        nombre_bodega,
        codigo_bodega_int,
        codigo_estado,
        crea_articulo
      FROM
        BODEGA
      WHERE
        codigo_bodega = ?;
      `,
      [id]
    );

    if (!rows.length) return null;

    return WarehouseMapper.toDomain(rows[0]);
  }
}