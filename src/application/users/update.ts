import { messages } from "../../config/validationMessages.js";
import { User } from "../../domain/entities/user.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { Bcrypt } from "../../infrastructure/security/Bcrypt.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";

export class UpdateUser {
    constructor (private userRepository: IUserRepository) {}

    async execute(id: number, data: Partial<User>): Promise<User> {
        const user = await this.userRepository.getById(id);

        if (!user) {
            throw new HttpError(messages.response.errors.user.not_found, 404);
        }

        if (data.rut !== undefined) user.rut = data.rut;
        if (data.dv !== undefined) user.dv = data.dv;
        if (data.name !== undefined) user.name = data.name;
        if (data.firstLastname !== undefined) user.firstLastname = data.firstLastname;
        if (data.secondLastname !== undefined) user.secondLastname = data.secondLastname;
        if (data.email !== undefined) user.email = data.email;
        if (data.password !== undefined) {
            const hasher = new Bcrypt();
            const hashPassword = await hasher.hash(data.password);
            user.password = hashPassword;
        }
        if (data.birthdate !== undefined) user.birthdate = data.birthdate;

        user.updatedAt = new Date();
        
        return await this.userRepository.update(id, user);
    }
}