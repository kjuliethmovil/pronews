/**
 * Archivo: src/models/authorization/RoleUser.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Tabla pivote para la relación muchos a muchos entre usuarios y roles.
 */

import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

export class RoleUser extends Model {
  public id!: number;
  public role_id!: number;
  public user_id!: number;
  public is_active!: "ACTIVE" | "INACTIVE";
}

export interface RoleUserI {
  id?: number;
  role_id: number;
  user_id: number;
  is_active: "ACTIVE" | "INACTIVE";
}

RoleUser.init(
  {
    is_active: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "role_users",
    sequelize,
    timestamps: false,
  }
);
