
import type { Permission } from "../../../domain/entities/permission.js";
import Crypto from "../../../infrastructure/security/AES.js";

export class PermissionResponseDto {
    id: string;
    code: string;
    description: string;
    isActive: boolean;
    service: string;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(permission: Permission) {
        this.id = Crypto.encrypt(permission.id);
        this.code = permission.code;
        this.description = permission.description;
        this.isActive = permission.isActive;
        this.service = permission.service;
        this.createdAt = permission.createdAt;
        this.updatedAt = permission.updatedAt;
    }
}