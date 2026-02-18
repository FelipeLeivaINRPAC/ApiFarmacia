import type { Request, Response, NextFunction } from "express";
import { messages } from "../../config/validationMessages.js";
import type { ZodObject } from "zod";

export const validateSchema = (schema: ZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (!req.body) throw new Error(messages.response.errors.auth.invalid_body);
            
            const parsed = schema.parse(req.body);
            res.locals.validatedBody = parsed;
            return next();

        } catch (error: any) {

            return res.status(400).json({
                success: false,
                message: messages.response.errors.auth.invalid_body,
                errors: error.issues,
            });
        }
    };
};