import type { Request, Response } from "express";
import type { GetCategoryWarehouseById } from "../../../application/categoryWarehouse/getCategoryWarehouseById.js";
import type { GetCategoryWarehouses } from "../../../application/categoryWarehouse/getCategoryWarehouses.js";
import { messages } from "../../../config/messages.js";
import { CategoryWarehouseResponseDTO } from "../response/categoryWarehouseResponseDTO.js";

export class CategoryWarehouseController {
  constructor(
    private readonly getCategoryWarehouses: GetCategoryWarehouses,
    private readonly getCategoryWarehouseById: GetCategoryWarehouseById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getCategoryWarehouses.execute();
            
      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new CategoryWarehouseResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const result = await this.getCategoryWarehouseById.execute(Number(req.params.id));

      if (result === null) {
        res.status(404).json({
          success: false,
          message: messages.validation.categoryWarehouse.not_found,
          data: null
        });
        return;
      }

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: new CategoryWarehouseResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}