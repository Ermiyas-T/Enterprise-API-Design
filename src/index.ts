import config from "./config.ts";
import { createServer } from "./server.ts";
import logger from "./logger.ts";
const server = createServer();
server.listen(config.port, () => {
  logger.info(`api running on port ${config.port}`);
});
