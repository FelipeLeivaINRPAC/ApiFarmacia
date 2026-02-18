export interface IAccount {
    id?: number;
    code: string;
}

export class AccountType {
    readonly id: number;
    code: string;
    
    constructor(accountType: IAccount) {
        this.id = accountType.id ?? Date.now();
        this.code = accountType.code;
    }
}