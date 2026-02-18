import { z } from "zod";

export const UpdateAccountSchema = z.object({
    isActive: z.boolean()
});