import type { SupplyDepartmentMovement } from "../../domain/supplyDepartmentMovements/SupplyDepartmentMovement.js";
import type { SupplyDepartmentMovementRepository } from "../../domain/supplyDepartmentMovements/SupplyDepartmentMovementRepository.js";

export class GetMovements {
  constructor(
    private readonly supplyDeparmentRepository: SupplyDepartmentMovementRepository
) {}

  async execute(): Promise<SupplyDepartmentMovement[]> {
    return await this.supplyDeparmentRepository.getAll();
  }
}