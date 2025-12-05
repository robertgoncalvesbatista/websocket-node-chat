import Router from "./lib/Router.ts";

const router = new Router();

router.get("/", (req, res) => {
  const response = JSON.stringify({ message: "Hello robert!" });

  res
    .writeHead(200, {
      "Content-Length": Buffer.byteLength(response),
      "Content-Type": "text/plain",
    })
    .end(response);
});

router.get("/main", (req, res) => {
  const response = JSON.stringify({ message: "Hello robert!" });

  res
    .writeHead(200, {
      "Content-Length": Buffer.byteLength(response),
      "Content-Type": "text/plain",
    })
    .end(response);
});

export default router;
