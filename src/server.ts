/**
 * Archivo: src/server.ts
 * Autor: Karyn Movil Estacio
 * Fecha de modificación: 15/10/2025
 * Descripción: Punto de entrada de la aplicación. Inicializa la clase App y arranca el servidor.
 */

import { App } from './config/index';

async function main() {
    const app = new App();
    await app.listen();
}

main();
