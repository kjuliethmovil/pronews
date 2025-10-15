/**
 * Archivo: src/models/News.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Modelo Sequelize para la tabla km_news.
 * Representa las noticias creadas y publicadas por los autores del sistema PRONEWS.
 */

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

export interface NewsI {
  id?: number;
  abstract: string;
  content_news: string;
  author_id: number;
}

export class News extends Model implements NewsI {
  public id!: number;
  public abstract!: string;
  public content_news!: string;
  public author_id!: number;
}

News.init(
  {
    abstract: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "El resumen de la noticia no puede estar vacío" },
        len: { args: [10, 255], msg: "El resumen debe tener entre 10 y 255 caracteres" },
      },
    },
    content_news: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: "El contenido de la noticia no puede estar vacío" },
      },
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "km_authors",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "News",
    tableName: "km_news",
    timestamps: false,
  }
);
