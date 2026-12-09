
import mysql from "mysql2/promise";

const isProduction = process.env.NODE_ENV === "production";
const useSSL = isProduction && process.env.DB_SSL === "true";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "kodix_chatbot",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  ssl: useSSL
    ? {
        rejectUnauthorized: true,
      }
    : undefined,
});

export default pool;
