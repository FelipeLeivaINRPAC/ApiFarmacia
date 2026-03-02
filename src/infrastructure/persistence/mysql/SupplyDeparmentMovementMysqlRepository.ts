import { SupplyDepartmentMovementMapper } from "./mappers/SupplyDepartmentMovementsMapper.js";
import type { Pool } from "mysql2/promise";
import type { SupplyDepartmentMovement } from "../../../domain/supplyDepartmentMovements/SupplyDepartmentMovement.js";
import type { SupplyDepartmentMovementRow } from "./entities/supplyDeparment/supplyDepartmentMovementRow.js";
import type { SupplyDepartmentMovementRepository } from "../../../domain/supplyDepartmentMovements/SupplyDepartmentMovementRepository.js";

export class SupplyDepartmentMovementsMysqlRepository implements SupplyDepartmentMovementRepository {
  constructor(private readonly pool: Pool) {}

  async getAll(): Promise<SupplyDepartmentMovement[]> {
    const [rows] = await this.pool.query<SupplyDepartmentMovementRow[]>(
      ` SELECT
          codigo_movimiento,
          codigo_articulo,
          numero_lote,
          rut_pjuridica,
          fecha_vencimiento,
          numero_registro_sanitario,
          codigo_acta_recepcion,
          codigo_tipo_movimiento,
          cantidad,
          codigo_receta,
          codigo_acta_despacho,
          tipo_recepcion,
          codigo_resolucion,
          valor_unitario,
          total_unitario,
          codigo_bodega,
          codigo_nota_credito,
          codigo_devolucion,
          codigo_donacion,
          codigo_ajuste_inventario
        FROM
          MOVIMIENTO LIMIT 1000;
      `
    );

    return rows.map(row => SupplyDepartmentMovementMapper.toDomain(row));
  }

  async getById(id: number): Promise<SupplyDepartmentMovement | null> {
    const [rows] = await this.pool.query<SupplyDepartmentMovementRow[]>(
      ` SELECT
          codigo_movimiento,
          codigo_articulo,
          numero_lote,
          rut_pjuridica,
          fecha_vencimiento,
          numero_registro_sanitario,
          codigo_acta_recepcion,
          codigo_tipo_movimiento,
          cantidad,
          codigo_receta,
          codigo_acta_despacho,
          tipo_recepcion,
          codigo_resolucion,
          valor_unitario,
          total_unitario,
          codigo_bodega,
          codigo_nota_credito,
          codigo_devolucion,
          codigo_donacion,
          codigo_ajuste_inventario
        FROM
          MOVIMIENTO
        WHERE
          codigo_movimiento = ?
      `,
      [id]
    );

    if (!rows.length) return null;

    return SupplyDepartmentMovementMapper.toDomain(rows[0]);
  }
}