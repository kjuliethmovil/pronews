/**
 * Archivo: src/config/index.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Configuración principal del servidor Express para el proyecto PRONEWS.
 * Carga las variables de entorno, inicializa middlewares, sincroniza la base de datos
 * y levanta el servidor en el puerto definido.
 */

import dotenv from "dotenv";
import express, { Application } from "express";
import morgan from "morgan";
import { sequelize, testConnection, getDatabaseInfo } from "../database/db";
var cors = require("cors");

dotenv.config();

export class App {
  public app: Application;

  constructor(private port?: number | string) {
    this.app = express();
    this.settings();
    this.middlewares();
    this.routes();
    this.dbConnection();
  }

  // Configurar puerto del servidor
  private settings(): void {
    this.app.set("port", this.port || process.env.PORT || 4000);
  }

  // Middlewares básicos del servidor
  private middlewares(): void {
    this.app.use(morgan("dev"));
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));
  }

  // Rutas del sistema (se agregarán más adelante)
  private routes(): void {
    // TODO: Importar rutas (authors, news, auth, etc.)
  }

  // Método para conectar y sincronizar la base de datos
  private async dbConnection(): Promise<void> {
    try {
      // Mostrar información de la base de datos seleccionada
      const dbInfo = getDatabaseInfo();
      console.log(`🔗 Intentando conectar a: ${dbInfo.engine.toUpperCase()}`);

      // Probar la conexión
      const isConnected = await testConnection();

      if (!isConnected) {
        throw new Error(
          `No se pudo conectar a la base de datos ${dbInfo.engine.toUpperCase()}`
        );
      }

      // Sincronizar la base de datos (no borra datos existentes)
      await sequelize.sync({ force: false });
      console.log(`📦 Base de datos sincronizada exitosamente`);

    } catch (error) {
      console.error("❌ Error al conectar con la base de datos:", error);
      process.exit(1); // Termina el proceso si no se conecta
    }
  }

  // Iniciar el servidor
  async listen() {
    await this.app.listen(this.app.get("port"));
    console.log(`🚀 Servidor ejecutándose en puerto ${this.app.get("port")}`);
  }
}
