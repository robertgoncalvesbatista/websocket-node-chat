import { DatabaseSync } from "node:sqlite";

import { DATABASE_PATH } from "../constants/application.ts";

export const connectionDB = new DatabaseSync(DATABASE_PATH);
