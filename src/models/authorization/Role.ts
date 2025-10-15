/**
 * Archivo: src/models/authorization/Role.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Modelo Sequelize para la tabla roles.
 * Define los roles de usuario del sistema PRONEWS (admin, editor, autor, etc.).
 */

import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

export class Role extends Model {
  public id!: number;
  public name!: string;
  public is_active!: "ACTIVE" | "INACTIVE";
}

export interface RoleI {
  id?: number;
  name: string;
  is_active: "ACTIVE" | "INACTIVE";
}

Role.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "El nombre del rol no puede estar vacío" },
      },
    },
    is_active: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "roles",
    sequelize,
    timestamps: false,
  }
);
