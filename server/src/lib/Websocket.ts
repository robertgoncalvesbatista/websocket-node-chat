class Websocket {
  constructor() {}

  public onConnection(ws: any, _data: any) {
    ws.on("message", (data: any) => this.onMessage(ws, data));
    ws.on("error", (error: any) => this.onError(ws, error));

    console.log(`onConnection`);
  }

  public onError(_ws: any, data: any) {
    console.error(`onError: ${data.message}`);
  }

  public onMessage(ws: any, data: any) {
    ws.send(`recebido!`);

    console.log(`onMessage: ${data}`);
  }
}

export default Websocket;
