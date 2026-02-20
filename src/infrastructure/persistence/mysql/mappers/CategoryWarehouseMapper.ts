import { CategoryWarehouse } from "../../../../domain/categoryWarehouse/CategoryWarehouse.js";
import type { CategoryWarehouseRow } from "../entities/categoryWarehouse/CategoryWarehouseRow.js";
import type { CategoryWarehousePersistence } from "../entities/categoryWarehouse/CategoryWarehousePersistence.js";

export class CategoryWarehouseMapper {
  static toDomain(row: CategoryWarehouseRow): CategoryWarehouse {
    return new CategoryWarehouse(
      row.codigo_tipo_bodega,
      row.nombre_tipo_bodega,
      row.codigo_estado === 1
    );
  }

  static toPersistence(categoryWarehouse: CategoryWarehouse): CategoryWarehousePersistence {
    return {
      codigo_tipo_bodega: categoryWarehouse.id,
      nombre_tipo_bodega: categoryWarehouse.name,
      codigo_estado: categoryWarehouse.isActive ? 1 : 0
    };
  }
}