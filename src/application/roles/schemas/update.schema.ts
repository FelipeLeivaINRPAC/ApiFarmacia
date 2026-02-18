import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const UpdateRoleSchema = z.object({
    name: z
        .string(messages.validatorSchema.shared.name.required)
        .min(3, messages.validatorSchema.shared.name.min)
        .optional(),
    
    description: z
        .string(messages.validatorSchema.shared.description.required)
        .min(3, messages.validatorSchema.shared.description.min)
        .optional(),

    permissions: z.array(z.string()).optional(),

    isActive: z.boolean().optional(),
});