import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validateBody = (schema: ZodSchema) => {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const result = schema.safeParse({
            params: req.params,
            body: req.body,
            query: req.query,
        });

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            });
        }

        const validatedData = result.data;

        // Apply validated and transformed body data
        if (
            typeof validatedData === "object" &&
            validatedData !== null &&
            "body" in validatedData
        ) {
            req.body = validatedData.body;
        }


        next();
    };
};