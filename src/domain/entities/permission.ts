export interface IPermission {
    id?: number;
    code: string;
    description: string;
    isActive?: boolean;
    service: string;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export class Permission {
    public id: number;
    public code: string;
    public description: string;
    public isActive: boolean;
    public service: string;
    public createdAt: Date;
    public updatedAt: Date | null;

    constructor(permission: IPermission) {
        this.id = permission.id ?? Date.now();
        this.code = permission.code;
        this.description = permission.description;
        this.isActive = permission.isActive ?? true;
        this.service = permission.service;
        this.createdAt = permission.createdAt ?? new Date();
        this.updatedAt = permission.updatedAt ?? null;
    }

    public activate() {
        this.isActive = true;
        this.updatedAt = new Date();
    }

    public deactivate() {
        this.isActive = false;
        this.updatedAt = new Date();
    }
}