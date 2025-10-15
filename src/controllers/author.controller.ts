/**
 * Archivo: src/controllers/authorization/author.controller.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Controlador CRUD para km_authors con borrado lógico y físico.
 */

import { Request, Response } from "express";
import { Author,AuthorI } from "../models/Author";


export class AuthorController {
  // Buscar todos los registros
  public async getAll(req: Request, res: Response): Promise<void> {
    try {
      const authors: AuthorI[] = await Author.findAll({ where: { is_active: "ACTIVE" } });
      res.status(200).json({ authors });
    } catch (error) {
      res.status(500).json({ error: "Error al obtener autores" });
    }
  }

  // Buscar por ID
  public async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const author = await Author.findOne({ where: { id, is_active: "ACTIVE" } });
      if (author) res.status(200).json(author);
      else res.status(404).json({ error: "Autor no encontrado o inactivo" });
    } catch (error) {
      res.status(500).json({ error: "Error al obtener el autor" });
    }
  }

  // Crear registro
  public async create(req: Request, res: Response): Promise<void> {
    const { name } = req.body;
    try {
      const newAuthor = await Author.create({ name, is_active: "ACTIVE" });
      res.status(201).json(newAuthor);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar registro
  public async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { name, is_active } = req.body;
    try {
      const author = await Author.findOne({ where: { id, is_active: "ACTIVE" } });
      if (author) {
        await author.update({ name, is_active });
        res.status(200).json(author);
      } else {
        res.status(404).json({ error: "Autor no encontrado o inactivo" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Eliminar físicamente
  public async delete(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      const author = await Author.findByPk(id);
      if (author) {
        await author.destroy();
        res.status(200).json({ message: "Autor eliminado correctamente" });
      } else {
        res.status(404).json({ error: "Autor no encontrado" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar el autor" });
    }
  }

  // Eliminar lógicamente
  public async deleteAdv(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      const author = await Author.findOne({ where: { id, is_active: "ACTIVE" } });
      if (author) {
        await author.update({ is_active: "INACTIVE" });
        res.status(200).json({ message: "Autor marcado como inactivo" });
      } else {
        res.status(404).json({ error: "Autor no encontrado" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error al marcar el autor como inactivo" });
    }
  }
}
