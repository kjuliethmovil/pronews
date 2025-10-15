/**
 * Archivo: src/models/Author.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Modelo Sequelize para la tabla km_authors.
 * Representa los autores de noticias registrados en el sistema PRONEWS.
 */

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { News } from "./News";

export interface AuthorI {
  id?: number;
  name: string;
}

export class Author extends Model implements AuthorI {
  public id!: number;
  public name!: string;
}

Author.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "El nombre del autor no puede estar vacío" },
      },
    },
  },
  {
    sequelize,
    modelName: "Author",
    tableName: "km_authors",
    timestamps: false,
  }
);

// 🔗 Relación 1:N — Un autor puede tener muchas noticias
Author.hasMany(News, {
  foreignKey: "author_id",
  sourceKey: "id",
});
News.belongsTo(Author, {
  foreignKey: "author_id",
  targetKey: "id",
});
