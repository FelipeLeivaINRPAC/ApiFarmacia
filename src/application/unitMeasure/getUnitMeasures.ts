import type { UnitMeasure } from "../../domain/unitMeasure/UnitMeasure.js";
import type { UnitMeasureRepository } from "../../domain/unitMeasure/UnitMeasureRepository.js";

export class GetUnitMeasures {
  constructor(
    private readonly unitMeasureRepository: UnitMeasureRepository
) {}

  async execute(): Promise<UnitMeasure[]> {
    return await this.unitMeasureRepository.getAll();
  }
}