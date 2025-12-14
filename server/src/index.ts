import { createServer } from "node:http";

import websocketserver from "./config/websocketserver.ts";
import { BACKLOG, HOST, PORT } from "./constants/application.ts";

import router from "./routes.ts";

const server = createServer(router.handle.bind(router));

server.listen(PORT, HOST, BACKLOG, () => {
  console.log("✨ Servidor iniciado com sucesso!");
  console.log("");
  console.log(`🌐 URL: http://${HOST}:${PORT}`);
  console.log("⏹️  Para parar o servidor, pressione CTRL+C");
});

websocketserver(server);
