import { Warehouse } from "../../../../domain/warehouse/Warehouse.js";
import type { WarehouseRow } from "../entities/warehouse/WarehouseRow.js";
import type { WarehousePersistence } from "../entities/warehouse/WarehousePersistence.js";

export class WarehouseMapper {
  static toDomain(row: WarehouseRow): Warehouse {
    return new Warehouse(
      row.codigo_bodega,
      row.codigo_servicio_clinico,
      row.codigo_tipo_bodega,
      row.nombre_bodega,
      row.codigo_bodega_int,
      row.codigo_estado === 1,
      row.crea_articulo === 1
    );
  }

  static toPersistence(warehouse: Warehouse): WarehousePersistence {
    return {
      codigo_bodega: warehouse.id,
      codigo_servicio_clinico: warehouse.serviceCode,
      codigo_tipo_bodega: warehouse.categoryWarehouseId,
      nombre_bodega: warehouse.name, 
      codigo_bodega_int: warehouse.internalCode,
      codigo_estado: warehouse.isActive ? 1 : 0,
      crea_articulo: warehouse.allowCreateArticle ? 1 : 0
    };
  }
}