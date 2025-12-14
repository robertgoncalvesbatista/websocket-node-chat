import { IncomingMessage, ServerResponse } from "node:http";

import HTTP from "../../constants/http.ts";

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

    const method = (req.method || "").toUpperCase();

    const foundRoute = this.routes.find((route) => {
      const regex = new RegExp(`^${route.path}(\\?.*)?$`);
      return req.url && regex.test(req.url) && route.method === method;
    });

    if (!foundRoute) {
      response.status(HTTP.NOT_FOUND).send({ message: "Not Found" });
      return;
    }

    // Helper to collect body for methods that may include payload
    const collectBodyAndHandle = () => {
      const chunks: Buffer[] = [];
      req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
      req.on("end", () => {
        if (chunks.length) {
          try {
            request.parseBody(Buffer.concat(chunks));
          } catch (err) {
            response
              .status(HTTP.BAD_REQUEST)
              .send({ message: "Invalid JSON body" });
            return;
          }
        }

        try {
          foundRoute.callback(request, response);
        } catch (err) {
          response.status(HTTP.SERVER_ERROR).send({ message: "Server error" });
        }
      });
      req.on("error", () =>
        response.status(HTTP.SERVER_ERROR).send({ message: "Request error" })
      );
    };

    switch (method) {
      case "POST":
      case "PUT":
      case "PATCH":
        collectBodyAndHandle();
        break;

      case "GET":
      case "DELETE":
      case "HEAD":
        try {
          foundRoute.callback(request, response);
        } catch (err) {
          response.status(HTTP.SERVER_ERROR).send({ message: "Server error" });
        }
        break;

      default:
        response.status(HTTP.NOT_FOUND).send({ message: "Not Found" });
        break;
    }
  }
}

export default BaseRouter;
