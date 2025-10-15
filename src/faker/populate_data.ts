/**
 * Archivo: src/faker/populate_data.ts
 * Autor: Karyn Movil Estacio
 * Fecha: 15/10/2025
 * Descripción: Script para poblar la base de datos del proyecto PRONEWS con datos falsos
 *               de autores y noticias utilizando Faker.
 */

import { faker } from "@faker-js/faker";
import { Author } from "../models/Author";
import { News } from "../models/News";

async function createFakeData() {
  try {
    console.log("🔹 Iniciando creación de datos falsos...");

    // ========================
    // CREAR AUTORES FALSOS
    // ========================
    for (let i = 0; i < 50; i++) {
      await Author.create({
        name: faker.person.fullName(),
      });
    }

    console.log("✅ 50 autores creados exitosamente.");

    // ========================
    // CREAR NOTICIAS FALSAS
    // ========================
    const authors = await Author.findAll();

    for (let i = 0; i < 50; i++) {
      await News.create({
        abstract: faker.lorem.sentence(8),
        content_news: faker.lorem.paragraphs(3),
        author_id:
          authors.length > 0
            ? authors[faker.number.int({ min: 0, max: authors.length - 1 })].id
            : null,
      });
    }

    console.log("✅ 50 noticias creadas exitosamente.");

    console.log("🎉 Datos falsos creados exitosamente en la base de datos.");
  } catch (error) {
    console.error("❌ Error al crear datos falsos:", error);
  }
}

// ========================
// EJECUCIÓN DEL SCRIPT
// ========================
createFakeData();

// ========================
// INSTRUCCIONES DE USO
// ========================
// 1️⃣ Instalar faker si no está instalado:
//     npm install @faker-js/faker
//
// 2️⃣ Ejecutar el script con:
//     npx ts-node src/faker/populate_data.ts
//
// 3️⃣ Verificar en la base de datos las tablas km_authors y km_news
