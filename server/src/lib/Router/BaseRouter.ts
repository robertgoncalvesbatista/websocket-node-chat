import { IncomingMessage, ServerResponse } from "node:http";

import HTTP from "../../enums/http.ts";

import Request from "../Request.ts";
import Response from "../Response.ts";

export type RouteCallback = (request: Request, response: Response) => void;

class BaseRouter {
  public routes: {
    path: string;
    method: string;
    callback: RouteCallback;
  }[];

  public response: Response;

  constructor() {
    this.routes = [];
    this.response = {} as Response;
  }

  public handle(req: IncomingMessage, res: ServerResponse) {
    const request = new Request(req);
    const response = new Response(res);

    const foundRoute = this.routes.find((route) => {
      const regex = new RegExp(`^${route.path}(\\?.*)?$`);
      return req.url && regex.test(req.url) && route.method === req.method;
    });

    if (foundRoute) {
      switch (req.method) {
        case "POST":
          req
            .on("data", (chunk) => request.parseBody(chunk))
            .on("end", () => foundRoute.callback(request, response));
          break;

        case "GET":
          foundRoute.callback(request, response);
          break;

        case "UPDATE":
          req
            .on("data", (chunk) => request.parseBody(chunk))
            .on("end", () => foundRoute.callback(request, response));
          break;

        case "DELETE":
          foundRoute.callback(request, response);
          break;
      }
    } else {
      response.status(HTTP.NOT_FOUND).send({ message: "Not Found" });
    }
  }
}

export default BaseRouter;
