export interface IUser {
    id?: number;
    rut: number;
    dv: string;
    name: string;
    firstLastname: string;
    secondLastname: string;
    email: string;
    password?: string;
    birthdate?: Date;
    accountId: number;
    createdAt?: Date;
    updatedAt?: Date | null;
}

export class User {
    readonly id: number;
    rut: number;
    dv: string;
    name: string;
    firstLastname: string;
    secondLastname: string;
    email: string;
    password: string;
    birthdate: Date;
    accountId: number;
    createdAt: Date;
    updatedAt: Date | null;

    constructor(user: IUser) {
        this.id = user.id ?? Date.now();
        this.rut = user.rut;
        this.dv = user.dv;
        this.name = user.name;
        this.firstLastname = user.firstLastname;
        this.secondLastname = user.secondLastname;
        this.email = user.email;
        this.password = user.password!;
        this.birthdate = user.birthdate!;
        this.accountId = user.accountId;
        this.createdAt = user.createdAt ?? new Date();
        this.updatedAt = user.updatedAt ?? null;
    }
}