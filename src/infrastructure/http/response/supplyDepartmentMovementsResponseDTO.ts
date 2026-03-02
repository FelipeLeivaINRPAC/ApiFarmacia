import { SupplyDepartmentMovement } from "../../../domain/supplyDepartmentMovements/SupplyDepartmentMovement.js";
import AES from "../../security/AES.js";

export class MovementsResponseDTO {
    id: string;
    articleId: string;
    articleName: string;
    serial: string;
    rutEntity: string;
    expireDate: Date | null;
    movementType: string;
    quantity: number;
    price: number;
    total: number;
    originWarehouse: string;
    targetWarehouse: string;

    constructor (movement: SupplyDepartmentMovement) {
        this.id = AES.encrypt(movement.id);
        this.articleId = AES.encrypt(movement.articleId);
        this.articleName = 'PENDIENTE';
        this.serial = 'PENDIENTE';
        this.rutEntity = 'PENDIENTE';
        this.expireDate = null;
        this.movementType = movement.typeMovement == 1 ? 'IN' : 'OUT';
        this.quantity = movement.quantity;
        this.price = movement.price;
        this.total = movement.total;
        this.originWarehouse = 'WAREHOUSE ORIGIN';
        this.targetWarehouse = 'WAREHOUSE TARGET';
    }
}