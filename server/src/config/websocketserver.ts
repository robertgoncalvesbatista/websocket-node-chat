import { IncomingMessage, Server, ServerResponse } from "node:http";
import { WebSocketServer } from "ws";

import Websocket from "../lib/Websocket.ts";

type HTTPServer = Server<typeof IncomingMessage, typeof ServerResponse>;

const websocket = new Websocket();

function websocketserver(server: HTTPServer) {
  const wss = new WebSocketServer({ server: server });
  wss.on("connection", websocket.onConnection.bind(websocket));

  console.log(`App Web Socket Server is running!`);

  return wss;
}

export default websocketserver;
