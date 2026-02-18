import type { Account } from "../entities/account.js";
import type { JwtPayload } from "jsonwebtoken";

export interface IJwtTokenRepository {
    generateAccessToken(account: Account): Promise<string>
    generateRefreshToken(account: Account): Promise<string>
    verifyAccessToken(token: string): Promise<JwtPayload>
    verifyRefreshToken(token: string): Promise<JwtPayload>
}