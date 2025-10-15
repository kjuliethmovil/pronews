/**
 * Archivo: src/database/db.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Configuración dinámica y conexión a base de datos para el proyecto PRONEWS.
 * Permite seleccionar el motor de base de datos desde el archivo .env 
 * (MySQL, PostgreSQL, SQL Server u Oracle).
 */

import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

// 🔧 Interfaz base para las configuraciones de cada motor
interface DatabaseConfig {
  dialect: string;
  host: string;
  username: string;
  password: string;
  database: string;
  port: number;
}

// 🎯 Configuraciones disponibles según el motor elegido en .env
const dbConfigurations: Record<string, DatabaseConfig> = {
  mysql: {
    dialect: "mysql",
    host: process.env.MYSQL_HOST || "localhost",
    username: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: process.env.MYSQL_NAME || "pronews",
    port: parseInt(process.env.MYSQL_PORT || "3306"),
  },
  postgres: {
    dialect: "postgres",
    host: process.env.POSTGRES_HOST || "localhost",
    username: process.env.POSTGRES_USER || "postgres",
    password: process.env.POSTGRES_PASSWORD || "",
    database: process.env.POSTGRES_NAME || "pronews",
    port: parseInt(process.env.POSTGRES_PORT || "5432"),
  },
  mssql: {
    dialect: "mssql",
    host: process.env.MSSQL_HOST || "localhost",
    username: process.env.MSSQL_USER || "sa",
    password: process.env.MSSQL_PASSWORD || "",
    database: process.env.MSSQL_NAME || "pronews",
    port: parseInt(process.env.MSSQL_PORT || "1433"),
  },
  oracle: {
    dialect: "oracle",
    host: process.env.ORACLE_HOST || "localhost",
    username: process.env.ORACLE_USER || "ALMACENDB_ADMIN",
    password: process.env.ORACLE_PASSWORD || "",
    database: process.env.ORACLE_NAME || "xe",
    port: parseInt(process.env.ORACLE_PORT || "1521"),
  },
};

// 🧠 Selecciona el motor definido en .env
const selectedEngine = process.env.DB_ENGINE || "mysql";
const selectedConfig = dbConfigurations[selectedEngine];

if (!selectedConfig) {
  throw new Error(`Motor de base de datos no soportado: ${selectedEngine}`);
}

// ⚙️ Inicialización de Sequelize
export const sequelize = new Sequelize(
  selectedConfig.database,
  selectedConfig.username,
  selectedConfig.password,
  {
    host: selectedConfig.host,
    port: selectedConfig.port,
    dialect: selectedConfig.dialect as any,
    logging: process.env.NODE_ENV === "development" ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// 🔍 Probar conexión
export const testConnection = async (): Promise<boolean> => {
  try {
    await sequelize.authenticate();
    console.log(`✅ Conexión exitosa a ${selectedEngine.toUpperCase()}`);
    return true;
  } catch (error) {
    console.error(`❌ Error al conectar con ${selectedEngine.toUpperCase()}:`, error);
    return false;
  }
};

// 📋 Información útil de conexión (usada en index.ts)
export const getDatabaseInfo = () => {
  return {
    engine: selectedEngine,
    config: selectedConfig,
    connectionString: `${selectedConfig.dialect}://${selectedConfig.username}@${selectedConfig.host}:${selectedConfig.port}/${selectedConfig.database}`,
  };
};
