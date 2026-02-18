import jwt, { type JwtPayload } from "jsonwebtoken";
import { messages } from "../../config/validationMessages.js";
import type { IJwtTokenRepository } from "../../domain/repositories/IJwtTokenRepository.js";
import type { Account } from "../../domain/entities/account.js";
import { Config } from "../../config/Config.js";

const PRIVATE_KEY = Config.jwt.privateKey.replace(/\\n/g, "\n");
const PUBLIC_KEY = Config.jwt.publicKey.replace(/\\n/g, "\n");

const issuer = "service_authentication_INRPAC";
const audience = "services_INRPAC";

export class JwtToken implements IJwtTokenRepository {
    async generateAccessToken(account: Account): Promise<string> {
        return jwt.sign(
            {
                sub: account.id,
                code: account.code,
                permissions: account.role.permissions.map(permission => ({
                    code: permission.code,
                    service: permission.service
                }))
            },
            PRIVATE_KEY,
            {
                algorithm: "RS256",
                expiresIn: "60m",
                issuer,
                audience
            }
        );
    }

    async generateRefreshToken(account: Account): Promise<string> {
        return jwt.sign(
            {
                sub: account.id,
                type: "refresh"
            },
            PRIVATE_KEY,
            {
                algorithm: "RS256",
                expiresIn: "7d",
                issuer,
                audience
            }
        );
    }

    async verifyAccessToken(token: string): Promise<JwtPayload> {
        return jwt.verify(token, PUBLIC_KEY, {
            algorithms: ["RS256"],
            issuer,
            audience
        }) as JwtPayload;
    }

    async verifyRefreshToken(token: string): Promise<JwtPayload> {
        const payload = jwt.verify(token, PUBLIC_KEY, {
            algorithms: ["RS256"],
            issuer,
            audience
        }) as JwtPayload;

        if (payload.type !== "refresh") {
            throw new Error(messages.response.errors.jwt.invalid_token);
        }

        return payload;
    }
}