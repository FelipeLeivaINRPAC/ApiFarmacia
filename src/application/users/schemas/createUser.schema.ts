import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const CreateUserSchema = z.object({
    rut: z.number({
        message: messages.validatorSchema.rut.integer
    })
        .int(messages.validatorSchema.rut.integer)
        .positive(messages.validatorSchema.rut.positive)
        .refine(val => val !== undefined, {
            message: messages.validatorSchema.rut.required,
        }),

    dv: z.string()
        .min(1, messages.validatorSchema.dv.required)
        .length(1, messages.validatorSchema.dv.length),

    name: z.string()
        .min(1, messages.validatorSchema.name.required)
        .min(2, messages.validatorSchema.name.min),

    firstLastname: z.string()
        .min(1, messages.validatorSchema.first_lastname.required)
        .min(2, messages.validatorSchema.first_lastname.min),

    secondLastname: z.string()
        .min(1, messages.validatorSchema.second_lastname.required)
        .min(2, messages.validatorSchema.second_lastname.min),

    email: z.email(messages.validatorSchema.email.invalid),

    password: z.string()
        .min(1, messages.validatorSchema.password.required)
        .min(6, messages.validatorSchema.password.min)
        .optional(),

    birthdate: z.coerce.date({
        error: messages.validatorSchema.birthdate.required,
    }),

    roleId: z
        .string(messages.validatorSchema.shared.idRole.required),

    createdAt: z.coerce.date({
        error: messages.validatorSchema.shared.created_at.format_error,
    }).optional(),
});
