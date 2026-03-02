import type { SupplyDepartmentMovement } from "../../domain/supplyDepartmentMovements/SupplyDepartmentMovement.js";
import type { SupplyDepartmentMovementRepository } from "../../domain/supplyDepartmentMovements/SupplyDepartmentMovementRepository.js";

export class GetMovementsById {
  constructor(
      private readonly supplyDeparmentRepository: SupplyDepartmentMovementRepository
  ) {}

    async execute(id: number): Promise<SupplyDepartmentMovement | null> {
      return await this.supplyDeparmentRepository.getById(id);
    }
}