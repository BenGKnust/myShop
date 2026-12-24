import mysql from "mysql2/promise";

process.loadEnvFile();

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: true, 
  database: "online_shop",
  decimalNumbers: true,
});
