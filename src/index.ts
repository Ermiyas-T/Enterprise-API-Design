import { createServer } from "./server.ts";
import config from "./config.ts";
const server = createServer();
server.listen(config.port, () => {
  console.log(`api running on port ${config.port}`);
});
