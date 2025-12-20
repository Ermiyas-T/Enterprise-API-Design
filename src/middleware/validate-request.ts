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
      return next(validationResult.error);
    }

    // Overwrite req.body with the validated and typed data
    req.body = validationResult.data;
    next();
  };
};
