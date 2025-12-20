import { NextFunction, Request, Response } from "express";
import config from "../config.ts";
import { getErrorMessage } from "../utils.ts";
import CustomError from "../errors/CustomError.ts";
import { UnauthorizedError } from "express-oauth2-jwt-bearer";
import { ZodError } from "zod";
export default function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent || config.debug) {
    next(error);
    return;
  }

  if (error instanceof CustomError) {
    res.status(error.statusCode).json({
      error: {
        message: error.message,
        code: error.code,
      },
    });
    return;
  }
  // Handle Zod validation errors
  if (error instanceof ZodError) {
    const validationError: ValidationError = {
      error: {
        message: error.name,
        code: "ERR_VALID",
        errors: error.issues.map((issue) => ({ message: issue.message })),
      },
    };
    return res.status(422).json(validationError);
  }
  if (error instanceof UnauthorizedError) {
    res.status(error.statusCode).json({
      error: {
        message: error.message,
        code: "code" in error ? error.code : "Err_Auth",
      },
    });
  }

  res.status(500).json({
    error: {
      message:
        getErrorMessage(error) ||
        "An error occurred. Please view logs for more details",
    },
  });
}
