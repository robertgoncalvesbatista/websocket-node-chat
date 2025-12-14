import { IncomingMessage, ServerResponse } from "node:http";

import HTTP from "../constants/http.ts";

type TServerResponse = ServerResponse<IncomingMessage> & {
  req: IncomingMessage;
};

class Response {
  protected response: TServerResponse;
  protected statusCode: number;
  protected headers: Record<string, string>;

  constructor(response: TServerResponse) {
    this.statusCode = HTTP.OK;
    this.headers = { "Content-Type": "application/json" };
    this.response = response;
  }

  public status(code: number) {
    this.statusCode = code;
    return this;
  }

  public header(key: string, value: string) {
    this.headers[key] = value;
    return this;
  }

  public send(data: object) {
    const jsonStringify = JSON.stringify(data);

    this.response
      .writeHead(this.statusCode, {
        "Content-Length": Buffer.byteLength(jsonStringify),
        ...this.headers,
      })
      .end(jsonStringify);
  }
}

export default Response;
