/**
 * Archivo: src/routes/news.routes.ts
 * Autor: Karyn Movil Estacio
 * Fecha de modificación: 15/10/2025
 * Descripción: Define las rutas HTTP para las operaciones CRUD del modelo News.
 */

import { Application } from "express";
import { NewsController } from "../controllers/news.controller";

export class NewsRoutes {
  public newsController: NewsController = new NewsController();

  public routes(app: Application): void {
    // Buscar todas las noticias
    app.route("/api/news").get(this.newsController.getAll);

    // Buscar una noticia por ID
    app.route("/api/news/:id").get(this.newsController.getById);

    // Crear una noticia
    app.route("/api/news").post(this.newsController.create);

    // Actualizar una noticia
    app.route("/api/news/:id").put(this.newsController.update);

    // Eliminar físicamente una noticia
    app.route("/api/news/:id").delete(this.newsController.delete);

    }
}
