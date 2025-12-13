import { IncomingHttpHeaders, IncomingMessage } from "node:http";

interface ParsedQueryParams {
  [key: string]: string | string[];
}

class Request {
  public readonly headers: IncomingHttpHeaders;
  public readonly method?: string;
  public readonly url?: string;
  public readonly httpVersion: string;
  public readonly statusCode?: number;
  public readonly statusMessage?: string;

  public body?: Record<string, unknown>;
  public params: ParsedQueryParams = {};

  constructor(request: IncomingMessage) {
    this.headers = request.headers;
    this.method = request.method;
    this.url = request.url;
    this.httpVersion = request.httpVersion;
    this.statusCode = request.statusCode;
    this.statusMessage = request.statusMessage;

    this.parseQueryParams();
  }

  /**
   * Parse query parameters from URL
   */
  private parseQueryParams(): void {
    if (!this.url || !this.url.includes("?")) {
      return;
    }

    const searchParams = new URLSearchParams(this.url.split("?")[1]);
    const params: ParsedQueryParams = {};

    searchParams.forEach((value, key) => {
      // Se houver múltiplos valores, converter para array
      if (key in params) {
        params[key] = Array.isArray(params[key])
          ? [...(params[key] as string[]), value]
          : [params[key] as string, value];
      } else {
        params[key] = value;
      }
    });

    this.params = params;
  }

  /**
   * Parse body from buffer
   * @throws SyntaxError if body is not valid JSON
   */
  public parseBody(chunk: Buffer): void {
    try {
      this.body = JSON.parse(chunk.toString());
    } catch (error) {
      throw new Error(
        `Failed to parse request body: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  /**
   * Get a single query parameter
   */
  public getParam(key: string): string | string[] | undefined {
    return this.params[key];
  }

  /**
   * Get a single query parameter as string
   */
  public getParamAsString(key: string): string | undefined {
    const param = this.params[key];
    return Array.isArray(param) ? param[0] : param;
  }

  /**
   * Check if request has query parameter
   */
  public hasParam(key: string): boolean {
    return key in this.params;
  }

  /**
   * Get header value
   */
  public getHeader(name: string): string | string[] | undefined {
    return this.headers[name.toLowerCase()];
  }

  /**
   * Get header value as string
   */
  public getHeaderAsString(name: string): string | undefined {
    const header = this.getHeader(name);
    return Array.isArray(header) ? header[0] : header;
  }

  /**
   * Check if request has body
   */
  public hasBody(): boolean {
    return this.body !== undefined && Object.keys(this.body).length > 0;
  }

  /**
   * Check if request is JSON
   */
  public isJson(): boolean {
    const contentType = this.getHeaderAsString("content-type");
    return contentType?.includes("application/json") ?? false;
  }
}

export default Request;
