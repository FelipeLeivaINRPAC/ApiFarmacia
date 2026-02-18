import { HttpError } from "../../infrastructure/utils/httpError.js";
import { messages } from "../../config/validationMessages.js";
import { User } from "../../domain/entities/user.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { Bcrypt } from "../../infrastructure/security/Bcrypt.js";
import type { IRoleRepository } from "../../domain/repositories/IRoleRepository.js";
import type { Role } from "../../domain/entities/role.js";

export class CreateUser {
    constructor (
        private userRepository: IUserRepository,
        private roleRepository: IRoleRepository
    ) {}

    async execute(data: Partial<User>, roleId: number): Promise<{user: User, role: Role}> {
        const role = await this.roleRepository.getById(roleId);
        const existingByEmail = await this.userRepository.getByEmail(data.email!);
        const existingByRut = await this.userRepository.getByRut(data.rut!);

        const user = existingByEmail ?? existingByRut;

        if (user) {
            throw new HttpError(messages.response.errors.user.repeated, 401);
        }

        if (!role) {
            throw new HttpError(messages.response.errors.role.not_found, 404);
        }

        const hasher = new Bcrypt();
        const defaultPassword = data.rut!.toString();
        const hashPassword = await hasher.hash(defaultPassword);

        try {
            const newUser = new User({
                rut: data.rut!,
                dv: data.dv!,
                name: data.name!,
                firstLastname: data.firstLastname!,
                secondLastname: data.secondLastname!,
                email: data.email!,
                password: hashPassword,
                accountId: 0
            });

            return {
                user: await this.userRepository.save(newUser, role),
                role
            }
        } catch (error) {
            console.log(error);
            throw new HttpError(messages.response.errors.server.insuficient_params, 400);
        }
    }
}