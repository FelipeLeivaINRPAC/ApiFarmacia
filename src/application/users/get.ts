import { messages } from "../../config/validationMessages.js";
import type { User } from "../../domain/entities/user.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class GetUser {
    constructor (private repository: IUserRepository) {}

    async execute(id: number): Promise<User> {
        const user = await this.repository.getById(id);

        if (!user) {
            throw new HttpError(messages.response.errors.user.not_found, 404);
        }

        return user;
    }
}