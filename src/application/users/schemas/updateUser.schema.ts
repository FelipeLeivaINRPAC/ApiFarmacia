import { z } from "zod";
import { messages } from "../../../config/validationMessages.js";

export const UpdateUserSchema = z.object({
    rut: z.number({
        message: messages.validatorSchema.rut.integer
    })
        .int(messages.validatorSchema.rut.integer)
        .positive(messages.validatorSchema.rut.positive)
        .refine(val => val !== undefined, {
            message: messages.validatorSchema.rut.required,
        })
        .optional(),

    dv: z.string()
        .min(1, messages.validatorSchema.dv.required)
        .length(1, messages.validatorSchema.dv.length)
        .optional(),

    name: z.string()
        .min(1, messages.validatorSchema.name.required)
        .min(2, messages.validatorSchema.name.min)
        .optional(),

    firstLastname: z.string()
        .min(1, messages.validatorSchema.first_lastname.required)
        .min(2, messages.validatorSchema.first_lastname.min)
        .optional(),

    secondLastname: z.string()
        .min(1, messages.validatorSchema.second_lastname.required)
        .min(2, messages.validatorSchema.second_lastname.min)
        .optional(),

    email: z.email(messages.validatorSchema.email.invalid).optional(),

    password: z.string()
        .min(1, messages.validatorSchema.password.required)
        .min(6, messages.validatorSchema.password.min)
        .optional(),

    birthdate: z.coerce.date({
        error: messages.validatorSchema.birthdate.required,
    }).optional(),
});