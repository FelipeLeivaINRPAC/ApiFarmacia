export class UnitMeasure {
    public readonly id: number;
    public name: string;
    public abbreviatedName: string;
    public isActive: boolean;

    constructor(
        id: number,
        name: string,
        abbreviatedName: string,
        isActive?: boolean
    ) {
        this.id = id;
        this.name = name;
        this.abbreviatedName = abbreviatedName;
        this.isActive = isActive ?? true;
    }
}