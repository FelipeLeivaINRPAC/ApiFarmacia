import type { Pool } from "mysql2/promise";
import type { UnitMeasureRow } from "./entities/unitMeasure/UnitMeasureRow.js";
import type { UnitMeasure } from "../../../domain/unitMeasure/UnitMeasure.js";
import { UnitMeasureMapper } from "./mappers/UnitMeasureMapper.js";
import type { UnitMeasureRepository } from "../../../domain/unitMeasure/UnitMeasureRepository.js";

export class UnitMeasureMysqlRepository implements UnitMeasureRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<UnitMeasure[]> {
    const [rows] = await this.pool.query<UnitMeasureRow[]>(
      ` SELECT
          codigo_unidad_medida,
          codigo_estado,
          nombre_unidad_medida,
          nombre_abreviado
        FROM
          UNIDAD_MEDIDA;
      `
    );

    return rows.map(row => UnitMeasureMapper.toDomain(row));
  }

  async getById(id: number): Promise<UnitMeasure | null> {
    const [rows] = await this.pool.query<UnitMeasureRow[]>(
      ` SELECT
          codigo_unidad_medida,
          codigo_estado,
          nombre_unidad_medida,
          nombre_abreviado
        FROM
          UNIDAD_MEDIDA
        WHERE
          codigo_unidad_medida = ?;
      `,
      [id]
    );

    if (!rows.length) return null;

    return UnitMeasureMapper.toDomain(rows[0]);
  }
}