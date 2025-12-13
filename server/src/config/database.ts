import { DatabaseSync } from "node:sqlite";

import { DATABASE_PATH } from "./application.ts";

/**
 * Conexão com o banco
 */
export const connectionDB = new DatabaseSync(DATABASE_PATH);
