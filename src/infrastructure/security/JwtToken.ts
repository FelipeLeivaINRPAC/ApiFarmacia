import jwt, { type JwtPayload } from "jsonwebtoken";
import { messages } from "../../config/messages.js";
import { Config } from "../../config/Config.js";

const PUBLIC_KEY = Config.jwt.publicKey.replace(/\\n/g, "\n");

const issuer = "service_authentication_INRPAC";
const audience = "services_INRPAC";

export interface IJwtToken {
    verifyAccessToken(token: string): Promise<JwtPayload>;
    verifyRefreshToken(token: string): Promise<JwtPayload>;
}

export class JwtToken implements IJwtToken {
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