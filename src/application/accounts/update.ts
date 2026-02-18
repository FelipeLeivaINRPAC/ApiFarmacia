import { messages } from "../../config/validationMessages.js";
import type { Account } from "../../domain/entities/account.js";
import type { IAccountRepository } from "../../domain/repositories/IAccountRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class UpdateAccount {
    constructor (
        private accountRepository: IAccountRepository
    ) {}

    async execute(id: number, data: Partial<Account>): Promise<Account> {
        const account = await this.accountRepository.getById(id);

        if (!account) {
            throw new HttpError(messages.response.errors.account.not_found, 404);
        }

        if (data.isActive !== undefined) account.isActive = data.isActive;
        account.updatedAt = new Date();

        return await this.accountRepository.update(id, account);
    }
}