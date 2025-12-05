import { connectionDB } from "../config/database.ts";

// Tabela de usuários
connectionDB.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id_user INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(100),
        email VARCHAR(100),
        password VARCHAR(100)
    );
`);
