import { messages } from "../../config/validationMessages.js";
import { HttpError } from "../../infrastructure/utils/httpError.js";
import { JwtToken } from "../../infrastructure/security/JwtToken.js";
import type { IAccountRepository } from "../../domain/repositories/IAccountRepository.js";

export class RefreshToken {
    constructor (
        private readonly accountRepository: IAccountRepository,
    ) {}

    async execute(refreshExpired: string): Promise<{ accessToken: string } | null> {
        const jwt = new JwtToken();

        if (refreshExpired === '' || refreshExpired == undefined || refreshExpired == null) {
            throw new HttpError(messages.response.errors.auth.unauthorized, 401);
        }

        const payload = await jwt.verifyRefreshToken(refreshExpired);
        const account = await this.accountRepository.getById(Number(payload!.sub));
        
        if (!account || account.isDeleted || !account.isActive) {
            throw new HttpError(messages.response.errors.auth.unauthorized, 401);
        }

        const newAccessToken = await jwt.generateAccessToken(account);

        return {
            accessToken: newAccessToken
        }
    }
}