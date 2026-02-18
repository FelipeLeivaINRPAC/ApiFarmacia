import type { User } from "../../domain/entities/user.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";

export class GetAllUsers {
    constructor (private repository: IUserRepository) {};

    async execute(): Promise<User[]> {
        return await this.repository.getAll();
    }
}