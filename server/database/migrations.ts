import fs from "node:fs";

import { connectionDB } from "../src/config/database.ts";

const path = "./database/sql";

try {
  if (!!fs.existsSync(path)) {
    const files = fs.readdirSync(path);

    files.forEach((file: any) => {
      if (file.endsWith(".sql")) {
        const query = fs.readFileSync(`${path}/${file}`, "utf-8");
        connectionDB.exec(query);
      }
    });

    console.log("✓ Migrações executadas!");
  }
} catch (err) {
  console.error(err);
}
