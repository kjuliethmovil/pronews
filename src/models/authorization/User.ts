/**
 * Archivo: src/models/authorization/User.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Modelo Sequelize para la tabla users.
 * Representa a los usuarios del sistema de autenticación PRONEWS.
 */

import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export class User extends Model {
  id!: number;
  public username!: string;
  public email!: string;
  public password!: string;
  public is_active!: "ACTIVE" | "INACTIVE";
  public avatar!: string;

  // Método para verificar contraseña
  public async checkPassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  // Generar token JWT
  public generateToken(): string {
    return jwt.sign({ id: this.id }, process.env.JWT_SECRET || "secret", {
      expiresIn: "10m",
    });
  }

  // Generar token de actualización
  public generateRefreshToken(): { token: string; expiresAt: Date } {
    const expiresIn = "5m";
    const token = jwt.sign({ id: this.id }, process.env.JWT_SECRET || "secret", {
      expiresIn,
    });
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    return { token, expiresAt };
  }
}

export interface UserI {
  id?: number;
  username: string;
  email: string;
  password: string;
  is_active: "ACTIVE" | "INACTIVE";
  avatar?: string;
}

User.init(
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "El nombre de usuario no puede estar vacío" },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: "Debe ingresar un correo electrónico válido" },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    is_active: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "users",
    sequelize,
    timestamps: false,
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
    },
  }
);
