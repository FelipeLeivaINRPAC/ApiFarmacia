import type { Request, Response } from "express";
import type { GetUnitMeasures } from "../../../application/unitMeasure/getUnitMeasures.js";
import type { GetUnitMeasureById } from "../../../application/unitMeasure/getUnitMeasureById.js";
import { messages } from "../../../config/messages.js";
import { UnitMeasureResponseDTO } from "../response/unitMeasureResponseDTO.js";

export class UnitMeasureController {
  constructor(
    private readonly getUnitMeasures: GetUnitMeasures,
    private readonly getUnitMeasureById: GetUnitMeasureById
  ) {}

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.getUnitMeasures.execute();
                  
      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: result.map(data => new UnitMeasureResponseDTO(data))
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const result = await this.getUnitMeasureById.execute(Number(req.params.id));
      
      if (result === null) {
        res.status(404).json({
          success: false,
          message: messages.validation.unitMeasure.not_found,
          data: null
        });
        return;
      }

      return res.status(200).json({
        success: true,
        message: messages.response.ok,
        data: new UnitMeasureResponseDTO(result)
      });

    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}