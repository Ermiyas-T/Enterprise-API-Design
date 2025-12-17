import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config.ts";
import AuthorizationError from "../errors/AuthorizationError.ts";

function AuthenticateUser(req: Request, res: Response, next: NextFunction) {
  //check the req header
  const authHeader: string = req.headers.authorization || "";
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AuthorizationError({
      message: "Authorization header missing or malformed",
      statusCode: 401,
      code: "ERR_AUTH",
    });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, config.appSecret);
    req.auth = { payload: decoded as JwtPayload, token };
    next();
  } catch {
    throw new AuthorizationError({
      message: "You are not authorized to perform this operation",
      statusCode: 403,
      code: "ERR_AUTH",
    });
  }
}
export default AuthenticateUser;
