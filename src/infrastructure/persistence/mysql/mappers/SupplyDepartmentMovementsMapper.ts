import type { SupplyDepartmentMovementPersistence } from "../entities/supplyDeparment/supplyDepartmentMovementPersistance.js";
import { SupplyDepartmentMovement } from "../../../../domain/supplyDepartmentMovements/SupplyDepartmentMovement.js";
import type { SupplyDepartmentMovementRow } from "../entities/supplyDeparment/supplyDepartmentMovementRow.js";

export class SupplyDepartmentMovementMapper {
  static toDomain(row: SupplyDepartmentMovementRow): SupplyDepartmentMovement {
    return new SupplyDepartmentMovement(
      row.codigo_movimiento,
      row.codigo_articulo,
      row.codigo_tipo_movimiento,
      row.cantidad,
      row.valor_unitario,
      row.codigo_bodega,
      row.tipo_recepcion,
      row.total_unitario,
      row.codigo_acta_recepcion,
      row.codigo_receta,
      row.codigo_nota_credito,
      row.codigo_devolucion,
      row.codigo_donacion,      
      row.codigo_ajuste_inventario
    );
  }

  static toPersistence(supplyDepartmentMovement: SupplyDepartmentMovement): SupplyDepartmentMovementPersistence {
    return {
      codigo_movimiento: supplyDepartmentMovement.id,
      codigo_articulo: supplyDepartmentMovement.articleId,
      numero_lote: '',
      rut_pjuridica: 0,
      codigo_tipo_movimiento: supplyDepartmentMovement.typeMovement,
      cantidad: supplyDepartmentMovement.quantity,
      tipo_recepcion: supplyDepartmentMovement.receptionType,
      codigo_bodega: supplyDepartmentMovement.warehouseId,
      valor_unitario: supplyDepartmentMovement.price,
      fecha_vencimiento: null,
      numero_registro_sanitario: null,
      codigo_acta_recepcion: supplyDepartmentMovement.receptionId,
      codigo_receta: supplyDepartmentMovement.prescriptionId,
      codigo_activa_despacho: 0,
      codigo_resolucion: null,
      total_unitario: supplyDepartmentMovement.total,
      codigo_nota_credito: supplyDepartmentMovement.creditNoteId,
      codigo_devolucion: supplyDepartmentMovement.devolutionId,
      codigo_donacion: supplyDepartmentMovement.donationId,
      codigo_ajuste_inventario: supplyDepartmentMovement.ajustInventaryId
    };
  }
}