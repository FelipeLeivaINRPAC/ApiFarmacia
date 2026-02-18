export interface IService {
    id?: number,
    name: string,
    apiKeyHash: string;
    expireAt: Date;
    accountId: number;
    createdAt?: Date,
    updatedAt?: Date | null;
}

export class Service {
    readonly id: number;
    public name: string;
    public apiKeyHash: string;
    public expireAt: Date;
    public accountId: number;
    public createdAt: Date;
    public updatedAt: Date | null;

    constructor (service: IService) {
        this.id = service.id ?? Date.now();
        this.name = service.name;
        this.apiKeyHash = service.apiKeyHash;
        this.expireAt = service.expireAt;
        this.accountId = service.accountId;
        this.createdAt = service.createdAt ?? new Date();
        this.updatedAt = service.updatedAt ?? null;
    }
}