import { messages } from "../../config/validationMessages.js";
import type { IAccountRepository } from "../../domain/repositories/IAccountRepository.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class DeleteAccount {
    constructor (
        private accountRepository: IAccountRepository,
        private userRepository: IUserRepository,
        private serviceRepository: IServiceRepository
    ) {}

    async execute (id: number, { hardDelete = false }: { hardDelete?: boolean }): Promise<boolean> {
        const account = await this.accountRepository.getById(id, true);

        if (!account) {
            throw new HttpError(messages.response.errors.user.not_found, 404);
        }

        if (hardDelete) {
            const idEntity = account.type?.id;

            if (idEntity) {
                switch(account.code) {
                    case 'user': {
                        await this.userRepository.delete(idEntity);
                        break;
                    }
                    case 'service': {
                        await this.serviceRepository.delete(idEntity);
                        break;
                    }
                    default: {
                        throw new HttpError(messages.response.errors.server.method_not_implemented, 500)
                    }
                }
            }

            const deleteAccount = await this.accountRepository.delete(id, true);

            return deleteAccount;

        } else {
            return await this.accountRepository.delete(id, false);
        }
    }
}