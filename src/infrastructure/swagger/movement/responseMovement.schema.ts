/**
 * @swagger
 * components:
 *   movement:
 *     movementResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Movement ID
 *         articleId:
 *           type: string
 *           description: Article ID
 *         articleName:
 *           type: string
 *           description: Article Name
 *         serial:
 *           type: string
 *           description: Article serial
 *         rutEntity:
 *           type: string
 *           description: Rut Company
 *         expireDate:
 *           type: string
 *           description: Expire date of the article
 *           format: date-time
 *         movementType:
 *           type: string
 *           description: Movement type
 *         quantity:
 *           type: number
 *           description: Quantity moved
 *         price:
 *           type: number
 *           description: Price unitary 
 *         total:
 *           type: number
 *           description: Total amount in the movement
 *         originWarehouse:
 *           type: string
 *           description: Warehouse origin
 *         targetWarehouse:
 *           type: number
 *           description: Warehouse target
 */
export {}