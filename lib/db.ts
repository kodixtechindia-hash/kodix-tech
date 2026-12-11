
import mysql from "mysql2/promise";

// ==========================================
// KODIX DATABASE CONFIGURATION
// ==========================================

const isProduction = process.env.NODE_ENV === "production";

// Production: GoDaddy cPanel MySQL
// Development: Local XAMPP MySQL

const dbConfig: mysql.PoolOptions = {
  host: isProduction
    ? process.env.CPANEL_DB_HOST || ""
    : process.env.DB_HOST || "127.0.0.1",

  port: Number(
    isProduction
      ? process.env.CPANEL_DB_PORT || 3306
      : process.env.DB_PORT || 3306
  ),

  user: isProduction
    ? process.env.CPANEL_DB_USER || ""
    : process.env.DB_USER || "root",

  password: isProduction
    ? process.env.CPANEL_DB_PASSWORD || ""
    : process.env.DB_PASSWORD || "",

  database: isProduction
    ? process.env.CPANEL_DB_NAME || ""
    : process.env.DB_NAME || "kodix_ai",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 15000,

  // Enable only if your cPanel MySQL connection requires SSL.
  ssl:
    isProduction && process.env.CPANEL_DB_SSL === "true"
      ? { rejectUnauthorized: false }
      : undefined,
};

// ==========================================
// PRODUCTION CONFIGURATION VALIDATION
// ==========================================

const requiredProductionVariables = [
  "CPANEL_DB_HOST",
  "CPANEL_DB_NAME",
  "CPANEL_DB_USER",
  "CPANEL_DB_PASSWORD",
];

function getMissingVariables(): string[] {
  if (!isProduction) return [];

  return requiredProductionVariables.filter(
    (key) => !process.env[key]?.trim()
  );
}

// ==========================================
// CREATE MYSQL POOL
// ==========================================

const pool = mysql.createPool(dbConfig);

// ==========================================
// CHECK DATABASE CONNECTION
// ==========================================

export async function checkDatabaseConnection() {
  let connection: mysql.PoolConnection | undefined;

  try {
    const missingVariables = getMissingVariables();

    if (missingVariables.length > 0) {
      throw new Error(
        `Missing production database variables: ${missingVariables.join(", ")}`
      );
    }

    connection = await pool.getConnection();

    const [rows] = await connection.query(`
      SELECT
        DATABASE() AS database_name,
        VERSION() AS mysql_version,
        @@hostname AS mysql_hostname,
        @@port AS mysql_port
    `);

    const result = rows as {
      database_name: string;
      mysql_version: string;
      mysql_hostname: string;
      mysql_port: number;
    }[];

    const info = result[0];

    console.log("KODIX DATABASE CONNECTION SUCCESS:", {
      database: info.database_name,
      version: info.mysql_version,
      hostname: info.mysql_hostname,
      port: info.mysql_port,
    });

    return {
      success: true,
      database: info.database_name,
      mysqlVersion: info.mysql_version,
      hostname: info.mysql_hostname,
      port: info.mysql_port,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unknown database connection error";

    console.error("KODIX DATABASE ERROR:", message);

    return {
      success: false,
      database: null,
      error: message,
    };
  } finally {
    connection?.release();
  }
}

// ==========================================
// CHECK CHATBOT TABLES
// ==========================================

export async function checkChatbotTables() {
  const requiredTables = [
    "chat_sessions",
    "chat_messages",
    "chat_leads",
  ];

  let connection: mysql.PoolConnection | undefined;

  try {
    const missingVariables = getMissingVariables();

    if (missingVariables.length > 0) {
      throw new Error(
        `Missing production database variables: ${missingVariables.join(", ")}`
      );
    }

    connection = await pool.getConnection();

    const [rows] = await connection.query(
      `SELECT TABLE_NAME
       FROM INFORMATION_SCHEMA.TABLES
       WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME IN (?, ?, ?)`,
      requiredTables
    );

    const existingTables = (
      rows as { TABLE_NAME: string }[]
    ).map((row) => row.TABLE_NAME);

    const missingTables = requiredTables.filter(
      (table) => !existingTables.includes(table)
    );

    return {
      success: missingTables.length === 0,
      existingTables,
      missingTables,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to check chatbot tables";

    console.error("KODIX TABLE CHECK ERROR:", message);

    return {
      success: false,
      existingTables: [],
      missingTables: requiredTables,
      error: message,
    };
  } finally {
    connection?.release();
  }
}

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default pool;
