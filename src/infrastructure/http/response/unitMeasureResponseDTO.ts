import type { UnitMeasure } from "../../../domain/unitMeasure/UnitMeasure.js";
import AES from "../../security/AES.js";

export class UnitMeasureResponseDTO {
    id: string;
    name: string;
    abbreviatedName: string;
    isActive: boolean;

    constructor (unitMeasure: UnitMeasure) {
        this.id = AES.encrypt(unitMeasure.id);
        this.name = unitMeasure.name;
        this.abbreviatedName = unitMeasure.abbreviatedName;
        this.isActive = unitMeasure.isActive;
    }
}