import { z } from "zod";

export const DeleteAccountSchema = z.object({
    hardDelete: z.boolean().optional()
});