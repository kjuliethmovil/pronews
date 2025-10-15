/**
 * Archivo: src/routes/authors.routes.ts
 * Autor: Karyn Movil Estacio
 * Fecha de modificación: 15/10/2025
 * Descripción: Define las rutas HTTP para las operaciones CRUD del modelo Author.
 */

import { Application } from "express";
import { AuthorController } from "../controllers/author.controller";

export class AuthorRoutes {
  public authorController: AuthorController = new AuthorController();

  public routes(app: Application): void {
    // Buscar todos los autores
    app.route("/api/authors").get(this.authorController.getAll);

    // Buscar un autor por ID
    app.route("/api/authors/:id").get(this.authorController.getById);

    // Crear un nuevo autor
    app.route("/api/authors").post(this.authorController.create);

    // Actualizar un autor existente
    app.route("/api/authors/:id").put(this.authorController.update);

    // Eliminar físicamente un autor
    app.route("/api/authors/:id").delete(this.authorController.delete);

   
  }
}
