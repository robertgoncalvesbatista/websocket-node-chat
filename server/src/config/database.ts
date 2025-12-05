import { DatabaseSync } from "node:sqlite";

import { DATABVASE_PATH } from "./application.ts";

/**
 * Conexão com o banco
 */
export const connectionDB = new DatabaseSync(DATABVASE_PATH);
