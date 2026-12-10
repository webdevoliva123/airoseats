import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validateRequest = <T extends z.ZodType>(schema: T) => {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }

        const validatedData = result.data;

        // Apply validated and transformed data
        if (typeof validatedData === "object" && validatedData !== null) {
            const data = validatedData as Record<string, unknown>;

            if ("body" in data) {
                req.body = data.body;
            }

            if ("params" in data) {
                req.params = data.params as Request["params"];
            }

            if ("query" in data) {
                req.query = data.query as Request["query"];
            }
        }

        next();
    };
};