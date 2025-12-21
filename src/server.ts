import config from "./config.ts";
import express, { Request, Response } from "express";
import errorHandler from "./middleware/error-handler.ts";
import morganMiddleware from "./middleware/morgan-middleware.ts";
import cors from "cors";
import v1 from "./routes/v1/index.ts";
export const createServer = () => {
  const app = express();
  app
    .disable("x-powered-by")
    .use(morganMiddleware)
    .use(express.urlencoded({ extended: true }))
    .use(express.json())
    .use(cors());

  app.get("/health", (req: Request, res: Response) => {
    res.json({ ok: true, environment: config.env });
  });
  app.use("/v1", v1);
  app.use(errorHandler);
  //not found handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({ message: "End Point Not found" });
  });
  return app;
};
