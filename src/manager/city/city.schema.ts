
import { z } from "zod";

export const createCitiesSchema = z.object({
   body : z.object({
    name: z
    .string({
        error: "Expected String Value, Example: Mumbai."
    })
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(255, "Name cannot exceed 255 characters"),

code: z
    .string({
        error: "Expected String Value, Example: MUM"
    })
    .trim()
    .min(2, "Code must contain at least 3 characters")
    .max(255, "Code cannot exceed 5 characters"),
   })
});

export type CreateCitiesSchemaType = z.infer<
    typeof createCitiesSchema
>;

export const updateCitiesSchema = z.object({
    params: z.object({
        cty_id: z
            .string({
                error: "Expected String Value, Example: CTY_ID_O1."
            })
            .trim()
            .min(2, "Cty_Id must contain at least 2 characters")
            .max(255, "Cty_Id cannot exceed 255 characters")
    }),

    body: z.object({
        name: z
            .string({
                error: "Expected String Value, Example: Mumbai."
            })
            .trim()
            .min(2, "Name must contain at least 2 characters")
            .max(255, "Name cannot exceed 255 characters"),

        code: z
            .string({
                error: "Expected String Value, Example: MUM"
            })
            .trim()
            .min(2, "Code must contain at least 3 characters")
            .max(255, "Code cannot exceed 5 characters"),
    })
});

export type UpdateCitiesSchemaType = z.infer<
    typeof updateCitiesSchema
>;

export const deleteCitiesSchema = z.object({
    params: z.object({
        cty_id: z
            .string({
                error: "Expected String Value, Example: CTY_ID_O1."
            })
            .trim()
            .min(2, "Cty_Id must contain at least 2 characters")
            .max(255, "Cty_Id cannot exceed 255 characters")
    }),
})

export type DeleteCitiesSchemaType = z.infer<
    typeof deleteCitiesSchema
>

export const detailsCitiesSchema = z.object({
    params: z.object({
        cty_id: z
        .string({
            error: "Expected String Value, Example: CTY_ID_O1."
        })
        .trim()
        .min(2, "Cty_Id must contain at least 2 characters")
        .max(255, "Cty_Id cannot exceed 255 characters")
}),
})

export type detailsCitiesSchemaType = z.infer<
    typeof detailsCitiesSchema
>