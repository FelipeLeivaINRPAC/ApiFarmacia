import type { CategoryWarehouse } from "../../domain/categoryWarehouse/CategoryWarehouse.js";
import type { CategoryWarehouseRepository } from "../../domain/categoryWarehouse/CategoryWarehouseRepository.js";

export class GetCategoryWarehouseById {
  constructor(
    private readonly categoryWarehouseRepository: CategoryWarehouseRepository
) {}

  async execute(categoryWarehouseId: number): Promise<CategoryWarehouse | null> {
    return await this.categoryWarehouseRepository.getById(categoryWarehouseId);
  }
}