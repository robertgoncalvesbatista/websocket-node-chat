import { useState } from "react";

import "./App.css";
import reactLogo from "./assets/react.svg";

import viteLogo from "/vite.svg";

function App() {
  const [form, setForm] = useState({ from: "", to: "", message: "" });

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          type="text"
          name="from"
          value={form.from}
          onChange={(event) => {
            setForm((prev) => {
              return { ...prev, from: event.target.value };
            });
          }}
        />

        <input
          type="text"
          name="to"
          value={form.to}
          onChange={(event) => {
            setForm((prev) => {
              return { ...prev, to: event.target.value };
            });
          }}
        />

        <input
          type="text"
          name="message"
          value={form.message}
          onChange={(event) => {
            setForm((prev) => {
              return { ...prev, message: event.target.value };
            });
          }}
        />

        <button
          type="button"
          onClick={() => {
            const websocket = new WebSocket("ws://localhost:8080");
            websocket.onopen = () => {
              websocket.send(JSON.stringify(form));
            };
          }}
        >
          Send
        </button>
      </div>
    </>
  );
}

export default App;
