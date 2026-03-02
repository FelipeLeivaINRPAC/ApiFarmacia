export class SupplyDepartmentMovement {
    readonly id: number;
    articleId: string;
    typeMovement: number;
    quantity: number;
    price: number;
    warehouseId: number;
    receptionType: number;
    total: number;
    receptionId: number | null;
    prescriptionId: number | null;
    creditNoteId: number | null;
    devolutionId: number | null;
    donationId: number | null;
    ajustInventaryId: number | null;

    constructor(
        id: number,
        articleId: string,
        typeMovement: number,
        quantity: number,
        price: number,
        warehouseId: number,
        receptionType: number,
        total: number | null,
        receptionId: number | null,
        prescriptionId: number | null,
        creditNoteId: number | null,
        devolutionId: number | null,
        donationId: number | null,
        ajustInventaryId: number | null,
    ) {
        this.id = id;
        this.articleId = articleId;
        this.quantity = quantity;
        this.price = price ?? 0;
        this.typeMovement = typeMovement;
        this.warehouseId = warehouseId;
        this.receptionType = receptionType;
        this.total = total ?? this.quantity * this.price;
        this.receptionId = receptionId;
        this.prescriptionId = prescriptionId;
        this.creditNoteId = creditNoteId;
        this.devolutionId = devolutionId;
        this.donationId = donationId;
        this.ajustInventaryId = ajustInventaryId;

    }
}