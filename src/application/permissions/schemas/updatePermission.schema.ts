import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const UpdatePermissionSchema = z.object({
    code: z.string()
        .min(5, messages.validatorSchema.permission.code.min)
        .optional(),
    
    description: z.string()
        .min(10, messages.validatorSchema.permission.description.min)
        .optional(),

    isActive: z.boolean().optional(),

    service: z.string()
        .min(5, messages.validatorSchema.permission.service.min)
        .optional(),
});