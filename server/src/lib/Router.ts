import { IncomingMessage, RequestListener, ServerResponse } from "node:http";

type RouteCallback = RequestListener<
  typeof IncomingMessage,
  typeof ServerResponse
>;

class Router {
  routes: { path: string; method: string; callback: RouteCallback }[];

  constructor() {
    this.routes = [];
  }

  get(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "GET", callback });
  }

  post(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "POST", callback });
  }
}

export default Router;
