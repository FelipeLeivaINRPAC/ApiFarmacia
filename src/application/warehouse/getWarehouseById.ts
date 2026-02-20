import type { Warehouse } from "../../domain/warehouse/Warehouse.js";
import type { WarehouseRepository } from "../../domain/warehouse/WarehouseRepository.js";

export class GetWarehouseById {
  constructor(
    private readonly warehouseRepository: WarehouseRepository
) {}

  async execute(warehouseId: number): Promise<Warehouse | null> {
    return await this.warehouseRepository.getById(warehouseId);
  }
}
