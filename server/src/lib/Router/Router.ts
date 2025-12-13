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

  public put(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "PUT", callback });
  }

  public delete(path: string, callback: RouteCallback) {
    this.routes.push({ path, method: "DELETE", callback });
  }
}

export default Router;
