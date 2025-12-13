import { createServer } from "node:http";

import { BACKLOG, HOST, PORT } from "./config/application.ts";
import websocketserver from "./config/websocketserver.ts";

import router from "./routes.ts";

const server = createServer(router.handle.bind(router));

server.listen(PORT, HOST, BACKLOG, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});

websocketserver(server);
