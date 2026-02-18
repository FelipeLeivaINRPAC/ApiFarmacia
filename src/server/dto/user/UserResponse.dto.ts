
import type { Role } from "../../../domain/entities/role.js";
import type { User } from "../../../domain/entities/user.js";
import Crypto from "../../../infrastructure/security/AES.js";

export class UserResponseDto {
    id: string;
    rut: number;
    dv: string;
    name: string;
    firstLastname: string;
    secondLastname: string;
    email: string;
    birthdate: Date;
    accountId: string;
    role: string;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(data: {user: User, role?: Role}) {
        this.id = Crypto.encrypt(data.user.id);
        this.rut = data.user.rut;
        this.dv = data.user.dv;
        this.name = data.user.name;
        this.firstLastname = data.user.firstLastname;
        this.secondLastname = data.user.secondLastname;
        this.email = data.user.email;
        this.birthdate = data.user.birthdate;
        this.accountId = Crypto.encrypt(data.user.accountId);
        this.role = data.role?.name ?? 'Sin Role';
        this.createdAt = data.user.createdAt;
        this.updatedAt = data.user.updatedAt;
    }
}