
import { z } from "zod";

export const createAirplaneSchema = z.object({
    model_number: z
        .string({
            error: "Expected String Value, Example: XYZ-232-JKL."
        })
        .trim()
        .min(2, "Model number must contain at least 2 characters")
        .max(255, "Model number cannot exceed 255 characters"),

    capacity: z
        .number({
            error: "Capacity must be a number, Example: 10 | 100 | 500"
        })
        .int("Capacity must be an integer")
        .positive("Capacity must be greater than zero")
});

export type CreateAirplaneSchemaType = z.infer<
    typeof createAirplaneSchema
>;

export const updateAirplaneSchema = z.object({
    params: z.object({
        model_number: z
            .string({
                error: "Expected String Value, Example: XYZ-232-JKL."
            })
            .trim()
            .min(2, "Model number must contain at least 2 characters")
            .max(255, "Model number cannot exceed 255 characters")
    }),

    body: z.object({
        capacity: z
            .number({
                error: "Capacity must be a number, Example: 10 | 100 | 500"
            })
            .int("Capacity must be an integer")
            .positive("Capacity must be greater than zero")
    })
});

export type UpdateAirplaneSchemaType = z.infer<
    typeof updateAirplaneSchema
>;

export const deleteAirplaneSchema = z.object({
    params  : z.object({
        model_number : z.string({
            error: "Expected String Value, Example: XYZ-232-JKL."
        })
        .trim()
        .min(2, "Model number must contain at least 2 characters")
        .max(255, "Model number cannot exceed 255 characters")
    })
})

export type DeleteAirplaneSchemaType = z.infer<
typeof deleteAirplaneSchema
>