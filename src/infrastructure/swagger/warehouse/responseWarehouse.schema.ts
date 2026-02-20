/**
 * @swagger
 * components:
 *   warehouse:
 *     warehouseResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Article ID
 *           minsalCode:
 *             type: string
 *             description: MINSAL code
 *           unitMeasureId:
 *             type: string
 *             description: Unit Measure ID
 *           categoryArticleId:
 *             type: string
 *             description: ID Category Article
 *           codeCreationArticle:
 *             type: string
 *             description: Code creation article
 *           name:
 *             type: string
 *             description: Article name
 *           warehouseId:
 *             type: string
 *             description: ID Warehouse
 *           codeArsenal:
 *             type: number
 *             description: Arsenal code
 *           quantity:
 *             type: number
 *             description: Quantity of article
 *           codePosology:
 *             type: number
 *             description: Posology code
 *             nullable: true
 *           minStockAbas:
 *             type: number
 *             description: Min stock in Abastecimiento's area
 *           minStockFarm:
 *             type: number
 *             description: Min stock in Farmacia's area
 *           isControlled:
 *             type: boolean
 *             description: Is a controller article
 *           criticalStockAbas:
 *             type: number
 *             description: Critical stock in Abastecimiento's area
 *           criticalStockFarm:
 *             type: number
 *             description: Critical stock in Farmacia's area
 *           expireDate:
 *             type: string
 *             description: Expire date of the article
 *             format: date-time
 *           sanitaryRegistry:
 *             type: number
 *             description: Register sanitary of the article
 *           isSterile:
 *             type: boolean
 *             description: Is a sterile article
 */
export {}