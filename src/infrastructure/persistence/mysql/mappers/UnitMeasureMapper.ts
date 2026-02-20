import type { UnitMeasureRow } from "../entities/unitMeasure/UnitMeasureRow.js";
import type { UnitMeasurePersistence } from "../entities/unitMeasure/UnitMeasurePersistence.js";
import { UnitMeasure } from "../../../../domain/unitMeasure/UnitMeasure.js";

export class UnitMeasureMapper {
  static toDomain(row: UnitMeasureRow): UnitMeasure {
    return new UnitMeasure(
      row.codigo_unidad_medida,
      row.nombre_unidad_medida,
      row.nombre_abreviado,
      row.codigo_estado === 1
    );
  }

  static toPersistence(unitMeasure: UnitMeasure): UnitMeasurePersistence {
    return {
      codigo_unidad_medida: unitMeasure.id,
      nombre_unidad_medida: unitMeasure.name,
      nombre_abreviado: unitMeasure.abbreviatedName,
      codigo_estado: unitMeasure.isActive ? 1 : 0,
    };
  }
}