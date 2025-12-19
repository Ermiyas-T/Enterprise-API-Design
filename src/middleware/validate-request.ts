import { Request, Response, NextFunction, RequestHandler } from "express";
import { z, ZodType } from "zod";

// Helper interface for strongly typed requests
interface TypedRequest<T> extends Request {
  body: T;
}

export const validateSchema = (schema: ZodType<unknown>): RequestHandler => {
  return (
    req: TypedRequest<z.infer<typeof schema>>,
    res: Response,
    next: NextFunction
  ) => {
    const validationResult = schema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validationResult.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Overwrite req.body with the validated and typed data
    req.body = validationResult.data;
    next();
  };
};
