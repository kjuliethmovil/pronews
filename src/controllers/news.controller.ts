/**
 * Archivo: src/controllers/authorization/news.controller.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Controlador CRUD para km_news con borrado lógico y físico.
 */

import { Request, Response } from "express";
import { News, NewsI } from "../models/News";
import { Author } from "../models/Author";


export class NewsController {
  // Buscar todos los registros
  public async getAll(req: Request, res: Response): Promise<void> {
    try {
      const news: NewsI[] = await News.findAll({
        where: { is_active: "ACTIVE" },
        include: [{ model: Author, attributes: ["id", "name"] }],
        order: [["id", "DESC"]],
      });
      res.status(200).json({ news });
    } catch (error) {
      res.status(500).json({ error: "Error al obtener las noticias" });
    }
  }

  // Buscar por ID
  public async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const news = await News.findOne({
        where: { id, is_active: "ACTIVE" },
        include: [{ model: Author, attributes: ["id", "name"] }],
      });
      if (news) res.status(200).json(news);
      else res.status(404).json({ error: "Noticia no encontrada o inactiva" });
    } catch (error) {
      res.status(500).json({ error: "Error al obtener la noticia" });
    }
  }

  // Crear registro
  public async create(req: Request, res: Response): Promise<void> {
    const { abstract, content_news, author_id } = req.body;
    try {
      const newNews = await News.create({ abstract, content_news, author_id, is_active: "ACTIVE" });
      res.status(201).json(newNews);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar registro
  public async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { abstract, content_news, author_id, is_active } = req.body;
    try {
      const news = await News.findOne({ where: { id, is_active: "ACTIVE" } });
      if (news) {
        await news.update({ abstract, content_news, author_id, is_active });
        res.status(200).json(news);
      } else {
        res.status(404).json({ error: "Noticia no encontrada o inactiva" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Eliminar físicamente
  public async delete(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      const news = await News.findByPk(id);
      if (news) {
        await news.destroy();
        res.status(200).json({ message: "Noticia eliminada correctamente" });
      } else {
        res.status(404).json({ error: "Noticia no encontrada" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar la noticia" });
    }
  }

  // Eliminar lógicamente
  public async deleteAdv(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      const news = await News.findOne({ where: { id, is_active: "ACTIVE" } });
      if (news) {
        await news.update({ is_active: "INACTIVE" });
        res.status(200).json({ message: "Noticia marcada como inactiva" });
      } else {
        res.status(404).json({ error: "Noticia no encontrada" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error al marcar la noticia como inactiva" });
    }
  }
}
