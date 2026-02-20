import type { UnitMeasure } from "../../domain/unitMeasure/UnitMeasure.js";
import type { UnitMeasureRepository } from "../../domain/unitMeasure/UnitMeasureRepository.js";

export class GetUnitMeasureById {
  constructor(
    private readonly unitMeasureRepository: UnitMeasureRepository
) {}

  async execute(unitMeasureId: number): Promise<UnitMeasure | null> {
    return await this.unitMeasureRepository.getById(unitMeasureId);
  }
}