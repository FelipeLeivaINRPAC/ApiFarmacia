import type { Request, Response, NextFunction } from 'express';
import { messages } from '../../config/validationMessages.js';
import { JwtToken } from '../../infrastructure/security/JwtToken.js';

export const AuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: messages.response.errors.auth.unauthorized
            });
        }

        const token = authHeader.replace('Bearer ', '');
        const jwt = new JwtToken();

        try {
            const payload = await jwt.verifyAccessToken(token);
            (req as any).session = payload;

            return next();

        } catch (error: any) {
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    success: false,
                    message: messages.response.errors.jwt.expired
                });
            }

            return res.status(401).json({
                success: false,
                message: messages.response.errors.jwt.invalid_token
            });
        }

    } catch (error: any) {
        console.log(error);
        
        return res.status(500).json({
            success: false,
            message: messages.response.errors.server.unknown
        });
    }
}