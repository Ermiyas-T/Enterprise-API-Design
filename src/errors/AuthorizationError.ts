import CustomError from "./CustomError.ts";

class AuthorizationError extends CustomError<ErrorCode> {}

export default AuthorizationError;
