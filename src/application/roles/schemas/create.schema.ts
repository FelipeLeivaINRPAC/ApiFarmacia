import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const CreateRoleSchema = z.object({
    name: z
        .string(messages.validatorSchema.shared.name.required)
        .min(3, messages.validatorSchema.shared.name.min),
    
    description: z
        .string(messages.validatorSchema.shared.description.required)
        .min(3, messages.validatorSchema.shared.description.min),

    permissions: z.array(z.string()).optional(),

    isActive: z.boolean().optional(),
});