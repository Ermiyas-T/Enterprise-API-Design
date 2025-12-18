import morgan from "morgan";
import logger from "../logger.ts";

const morganMiddleware = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  {
    stream: {
      write: (message: string) => logger.http(message.trim()),
    },
  }
);
export default morganMiddleware;
