import { messages } from "../../config/validationMessages.js";
import type { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";
import type { IToken } from "./interfaces/IToken.js";
import type { IServiceRepository } from "../../domain/repositories/IServiceRepository.js";
import { Bcrypt } from "../../infrastructure/security/Bcrypt.js";
import type { IAccountRepository } from "../../domain/repositories/IAccountRepository.js";
import type { IPayloadService, IPayloadUser } from "./interfaces/IToken.js";
import { JwtToken } from "../../infrastructure/security/JwtToken.js";

type Payload = IPayloadUser | IPayloadService;

export class Login {
    constructor(
        private readonly accountRepository: IAccountRepository,
        private readonly userRepository: IUserRepository,
        private readonly serviceRepository: IServiceRepository
    ) {}

    async execute(headers: Record<string, any>, body?: { email?: string; password?: string }): Promise<IToken> {
        const apiKey = headers["x-api-key"] as string | undefined;
        const email = body?.email;
        const password = body?.password;

        if (!apiKey && !email && !password) {
            throw new HttpError(messages.response.errors.auth.unauthorized, 401);
        }
    
        let account;
        let payload: Payload;

        // 🔹 SERVICE LOGIN (API KEY)
        if (apiKey) {
            const service = await this.serviceRepository.getByApiKey(apiKey);

            if (!service) {
                throw new HttpError(
                    messages.response.errors.auth.unauthorized,
                    401
                );
            }

            if (service.expireAt.getTime() < Date.now()) {
                throw new HttpError(
                    messages.response.errors.jwt.expired,
                    401
                );
            }

            account = await this.accountRepository.getById(service.accountId);
            payload = {
                name: service.name
            };

        // 🔹 USER LOGIN (EMAIL + PASSWORD)
        } else {
            const user = await this.userRepository.getByEmail(email!);

            if (!user) {
                throw new HttpError(
                    messages.response.errors.user.not_found,
                    404
                );
            }

            const bcrypt = new Bcrypt();
            const isValid = await bcrypt.compare(password!, user.password);

            if (!isValid) {
                throw new HttpError(
                    messages.response.errors.auth.unauthorized,
                    401
                );
            }

            account = await this.accountRepository.getById(user.accountId);
            payload = {
                name: user.name,
                firstLastname: user.firstLastname,
                secondLastname: user.secondLastname,
                email: user.email
            };
        }

        // 🔒 Account validation
        if (!account || account.isDeleted || !account.isActive) {
            throw new HttpError(
                messages.response.errors.auth.unauthorized,
                401
            );
        }

        const jwt = new JwtToken();
        const accessToken = await jwt.generateAccessToken(account);
        const refreshToken = await jwt.generateRefreshToken(account);

        return {
            accessToken,
            refreshToken,
            account: payload
        };
    }
}
