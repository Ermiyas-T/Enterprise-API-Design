import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import config from "./config.ts";

const logLevels = {
  error: 0, // highest priority
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const logger = winston.createLogger({
  levels: logLevels,
  level: config.logLevel,
  format: winston.format.combine(
    winston.format.errors({ stack: true }),
    winston.format.timestamp({
      format: "YYYY-MM-DD hh:mm:ss.SSS A",
    }),
    winston.format.printf(
      ({ timestamp, level, message, logMetadata, stack }) => {
        return `${timestamp} ${level}: ${logMetadata || ""} ${message} ${stack || ""}`;
      }
    )
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize({ all: true }),
        winston.format.printf(
          ({ timestamp, level, message, stack, ...meta }) => {
            const metaString = Object.keys(meta).length
              ? JSON.stringify(meta)
              : "";
            return `${timestamp} ${level}: ${message} ${metaString} ${stack || ""}`;
          }
        )
      ),
    }),
  ],
});
winston.addColors({
  error: "red",
  warn: "yellow",
  info: "green",
  http: "magenta bold",
  debug: "blue",
});

const fileTransport = new DailyRotateFile({
  filename: "logs/application-%DATE%.log",
  level: "http",
  datePattern: "YYYY-MM-DD",
  zippedArchive: true,
  maxSize: "20m",
  maxFiles: "14d",
  format: winston.format.combine(
    winston.format.errors({ stack: true }),
    winston.format.timestamp(),
    winston.format.json()
  ),
});

logger.add(fileTransport);

export default logger;
