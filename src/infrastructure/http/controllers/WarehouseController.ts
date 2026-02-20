import type { Request, Response } from "express";
import type { GetWarehouses } from "../../../application/warehouse/getWarehouses.js";
import type { GetWarehouseById } from "../../../application/warehouse/getWarehouseById.js";
import { messages } from "../../../config/messages.js";
import { WarehouseResponseDTO } from "../response/warehouseResponseDTO.js";

export class WarehouseController {
  constructor(
    private readonly getWarehouses: GetWarehouses,
    private readonly getWarehouseById: GetWarehouseById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getWarehouses.execute();

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new WarehouseResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const result = await this.getWarehouseById.execute(Number(req.params.id));

      if (result === null) {
        res.status(404).json({
          success: false,
          message: messages.validation.article.not_found,
          data: null
        });
        return;
      }

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: new WarehouseResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}