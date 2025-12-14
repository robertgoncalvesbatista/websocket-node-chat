/**
 * Caminho do base de dados
 */
export const DATABASE_PATH = "storage/database/orm.db";

/**
 * Host do servidor
 * @default 127.0.0.1
 */
export const HOST = String(process.env.HOST || "127.0.0.1");

/**
 * Porta do servidor
 * @default 8080
 */
export const PORT = Number(process.env.PORT || 8080);

/**
 * Número máximo de conexões pendentes na fila
 * @default 511
 */
export const BACKLOG = 511;
