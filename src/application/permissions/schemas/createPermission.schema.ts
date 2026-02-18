import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const CreatePermissionSchema = z.object({
    code: z.string()
        .min(5, messages.validatorSchema.permission.code.min),
    
    description: z.string()
        .min(10, messages.validatorSchema.permission.description.min),

    service: z.string(messages.validatorSchema.permission.service.required)
        .min(5, messages.validatorSchema.permission.service.min),

    isActive: z.boolean().optional(),

    createdAt: z.coerce.date({
        error: messages.validatorSchema.shared.created_at.format_error,
    }).optional(),
});
