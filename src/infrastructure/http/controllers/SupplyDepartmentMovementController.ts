import { messages } from "../../../config/messages.js";
import { MovementsResponseDTO } from "../response/supplyDepartmentMovementsResponseDTO.js";
import type { GetMovements } from "../../../application/supplyDeparmentMovements/getSupplyDepartmentMovement.js";
import type { GetMovementsById } from "../../../application/supplyDeparmentMovements/getSupplyDepartmentMovementById.js";
import type { Request, Response } from "express";

export class SupplyDepartmentMovementController {
  constructor(
    private readonly getMovements: GetMovements,
    private readonly getMovementsById: GetMovementsById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getMovements.execute();

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new MovementsResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const result = await this.getMovementsById.execute(Number(req.params.id));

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
        data: new MovementsResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}