import { messages } from "../../config/validationMessages.js";
import type { Account } from "../../domain/entities/account.js";
import type { IAccountRepository } from "../../domain/repositories/IAccountRepository.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class GetAccount {
    constructor (
        private accountRepository: IAccountRepository,
        private userRepository: IUserRepository,
        private serviceRepository: IServiceRepository
    ) {};

    async execute(id: number): Promise<Account> {
        const account = await this.accountRepository.getById(id);

        if (!account) {
            throw new HttpError(messages.response.errors.account.not_found, 404);
        }

        switch (account.code) {
            case 'user': {
                account.type = await this.userRepository.getByAccountId(account.id);
                break;
            }
            case 'service': {
                account.type = await this.serviceRepository.getByAccountId(account.id);
                break;
            }
            default: {
                throw new HttpError(messages.response.errors.server.unknown, 500);
            }
        }

        return account;
    }
}