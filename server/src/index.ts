import { createServer } from "node:http";

import { BACKLOG, HOST, PORT } from "./config/application.ts";
import websocketserver from "./config/websocketserver.ts";

import DatabaseORM from "./lib/DatabaseORM.ts";

import router from "./routes.ts";

const server = createServer((req, res) => {
  const foundRoute = router.routes.find((route) => {
    return route.path === req.url && route.method === req.method;
  });

  if (foundRoute) {
    foundRoute.callback(req, res);
  } else {
    const response = JSON.stringify({ message: "Not Found" });

    res
      .writeHead(404, {
        "Content-Length": Buffer.byteLength(response),
        "Content-Type": "text/plain",
      })
      .end(response);
  }
});

const database = new DatabaseORM();
const users = database.insert("users", [
  {
    id_user: 1,
    name: "robert",
    email: "l8G1u@example.com",
    password: "123456",
  },
]);
console.log(users);

server.listen(PORT, HOST, BACKLOG, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});

websocketserver(server);
