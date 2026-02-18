import type { Request, Response, NextFunction } from "express";
import { messages } from "../../config/validationMessages.js";

export const AuthorizeMiddleware = (permissionsAllowed: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const session = (req as any).session;
        
            if (!session || session.permissions.legth == 0) {
                return res.status(401).json({
                    success: false,
                    message: messages.response.errors.auth.unauthorized
                });
            }

            let allowed = false;

            for (const permission of session.permissions) {
                const myService = permission.service.toLowerCase().replace(/\s+/g,'_');
                const myPermission = permission.code.toLowerCase();

                if (permissionsAllowed.includes(`${myService}.${myPermission}`)) {
                    allowed = true;
                    break;
                }
            }

            if (!allowed) {
                return res.status(403).json({
                    success: false,
                    message: messages.response.errors.auth.forbidden
                });
            }

            next();

        } catch (error: any) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
    };
};
