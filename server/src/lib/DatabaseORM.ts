import { DatabaseSync, StatementSync } from "node:sqlite";

import { connectionDB } from "../config/database.ts";

class DatabaseORM {
  database: DatabaseSync;

  constructor() {
    this.database = connectionDB;
  }

  /*
   * Select data from the database
   *
   * @param table: string
   * @param columns: string
   */
  public select(table: string, columns: string) {
    const sql = `SELECT ${columns} FROM ${table}`;
    const query = this.database.prepare(sql);

    return query.all();
  }

  /*
   * Insert data into the database
   *
   * @param table: string
   * @param data: Record<string, unknown>[]
   */
  public insert(table: string, data: Record<string, string | number>[]) {
    const object = Object.keys(data[0]);

    const stringColumns = object.join(", ");
    const stringValues = object.map(() => "?").join(", ");

    let sql: string;
    let query: StatementSync;

    sql = `INSERT INTO ${table} (${stringColumns}) VALUES (${stringValues})`;
    query = this.database.prepare(sql);

    data.forEach((item) => {
      const registry = Object.values(item);
      query.run(...registry);
    });

    sql = `SELECT * FROM ${table}`;
    query = this.database.prepare(sql);

    return query.all();
  }

  public update(table: string, data: Record<string, string | number>) {
    const object = Object.keys(data);

    const stringColumns = object.map((item) => `${item} = ?`).join(", ");
    const stringWhere = object.map((item) => `${item} = ?`).join(" AND ");

    let sql: string;
    let query: StatementSync;

    sql = `UPDATE ${table} SET ${stringColumns} WHERE ${stringWhere}`;
    query = this.database.prepare(sql);

    const registry = Object.values(data);
    query.run(...registry);

    sql = `SELECT * FROM ${table}`;
    query = this.database.prepare(sql);

    return query.all();
  }
}

export default DatabaseORM;

// // Create a prepared statement to read data from the database.
// const query = database.prepare("SELECT * FROM data ORDER BY key");

// DDL - Data Definition Language
//   - CREATE, ALTER, DROP

// DML - Data Manipulation Language
//   - SELECT, INSERT, UPDATE, DELETE

// DCL - Data Control Language
//   - GRANT, DENY, REVOKE

// DTL - Data Transaction Language
//   - BEGIN, COMMIT, ROLLBACK
