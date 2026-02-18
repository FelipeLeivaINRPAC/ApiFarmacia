import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const CreateServiceSchema = z.object({
    name: z.string()
        .min(5, messages.validatorSchema.shared.name.min),
    
    roleId: z
        .string(messages.validatorSchema.shared.idRole.required),

    createdAt: z.coerce.date({
        error: messages.validatorSchema.shared.created_at.format_error,
    }).optional(),
});