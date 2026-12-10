
import mysql from "mysql2/promise";

// ==========================================
// KODIX DATABASE CONFIGURATION
// ==========================================

const isProduction = process.env.NODE_ENV === "production";

const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "kodix_chatbot",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000,

  // Enable verified TLS only in production when configured.
  ssl:
    isProduction && process.env.DB_SSL === "true"
      ? {
          rejectUnauthorized: true,
          minVersion: "TLSv1.2",
        }
      : undefined,
};

// ==========================================
// ENVIRONMENT DIAGNOSTICS
// ==========================================

console.log("KODIX DATABASE CONFIGURATION:", {
  environment: process.env.NODE_ENV,
  host: dbConfig.host,
  database: dbConfig.database,
  sslEnabled: Boolean(dbConfig.ssl),
  sslSetting: process.env.DB_SSL,
});

// ==========================================
// VALIDATE CONFIGURATION
// ==========================================

if (isProduction) {
  const requiredVariables = [
    "DB_HOST",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
  ];

  const missingVariables = requiredVariables.filter(
    (key) => !process.env[key]
  );

  if (missingVariables.length > 0) {
    console.error(
      "KODIX DATABASE CONFIGURATION ERROR:",
      missingVariables.join(", ")
    );
  }

  if (process.env.DB_SSL !== "true") {
    console.warn(
      "KODIX WARNING: DB_SSL is not enabled in production."
    );
  }
}

// ==========================================
// CREATE MYSQL CONNECTION POOL
// ==========================================

const pool = mysql.createPool(dbConfig);

// ==========================================
// DATABASE CONNECTION DIAGNOSTIC
// ==========================================

export async function checkDatabaseConnection() {
  let connection: mysql.PoolConnection | undefined;

  try {
    connection = await pool.getConnection();

    const [rows] = await connection.query(
      `SELECT
        DATABASE() AS database_name,
        VERSION() AS mysql_version,
        @@hostname AS mysql_hostname,
        @@port AS mysql_port
      `
    );

    const result = rows as {
      database_name: string | null;
      mysql_version: string;
      mysql_hostname: string;
      mysql_port: number;
    }[];

    const activeDatabase = result[0]?.database_name;

    console.log("=================================");
    console.log("KODIX DATABASE CONNECTION SUCCESS");
    console.log("Active database:", activeDatabase);
    console.log("MySQL version:", result[0]?.mysql_version);
    console.log("MySQL hostname:", result[0]?.mysql_hostname);
    console.log("MySQL port:", result[0]?.mysql_port);
    console.log("SSL configured:", Boolean(dbConfig.ssl));
    console.log("=================================");

    return {
      success: true,
      database: activeDatabase,
      mysqlVersion: result[0]?.mysql_version,
      hostname: result[0]?.mysql_hostname,
      port: result[0]?.mysql_port,
    };

  } catch (error) {
    console.error("KODIX DATABASE CONNECTION FAILED:", error);

    return {
      success: false,
      database: null,
      error:
        error instanceof Error
          ? error.message
          : "Unknown database connection error",
    };

  } finally {
    connection?.release();
  }
}

// ==========================================
// EXPORT MYSQL POOL
// ==========================================

export default pool;
