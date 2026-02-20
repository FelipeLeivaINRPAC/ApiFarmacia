import type { CategoryWarehouse } from "../../domain/categoryWarehouse/CategoryWarehouse.js";
import type { CategoryWarehouseRepository } from "../../domain/categoryWarehouse/CategoryWarehouseRepository.js";

export class GetCategoryWarehouses {
  constructor(
    private readonly categoryWarehouseRepository: CategoryWarehouseRepository
) {}

  async execute(): Promise<CategoryWarehouse[]> {
    return await this.categoryWarehouseRepository.getAll();
  }
}