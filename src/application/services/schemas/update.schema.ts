import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const UpdateServiceSchema = z.object({
    name: z.string()
        .min(5, messages.validatorSchema.shared.name.min),
});