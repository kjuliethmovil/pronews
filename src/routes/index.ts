/**
 * Archivo: src/routes/index.ts
 * Autor: Karyn Movil Estacio
 * Fecha de modificación: 15/10/2025
 * Descripción: Registra todas las rutas disponibles en el sistema PRONEWS.
 */

import { Application } from "express";
import { AuthorRoutes } from "./authors.routes";
import { NewsRoutes } from "./news.routes";

export class Routes {
  public authorRoutes: AuthorRoutes = new AuthorRoutes();
  public newsRoutes: NewsRoutes = new NewsRoutes();

  public routes(app: Application): void {
    this.authorRoutes.routes(app);
    this.newsRoutes.routes(app);
  }
}
