import BaseRouter, { RouteCallback } from "./BaseRouter.ts";

class Router extends BaseRouter {
  constructor() {
    super();
  }

  public get(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "GET", callback });
  }

  public post(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "POST", callback });
  }
}

export default Router;
