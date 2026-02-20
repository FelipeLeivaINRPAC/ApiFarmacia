import type { Warehouse } from "../../domain/warehouse/Warehouse.js";
import type { WarehouseRepository } from "../../domain/warehouse/WarehouseRepository.js";

export class GetWarehouses {
  constructor(
    private readonly warehouseRepository: WarehouseRepository
) {}

  async execute(): Promise<Warehouse[]> {
    return await this.warehouseRepository.getAll();
  }
}
