import { readFileSync } from "node:fs";
import mysql from "mysql2/promise";

process.loadEnvFile();

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: true, 
  multipleStatements: true,
});

const sql = readFileSync("database/schema.sql", "utf8");
await connection.query(sql);
await connection.end();

console.log("Database is ready.");