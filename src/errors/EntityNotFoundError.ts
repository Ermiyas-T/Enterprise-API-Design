import CustomError from "./CustomError.ts";
class EntityNotFoundError extends CustomError<ErrorCode> {}
export default EntityNotFoundError;
