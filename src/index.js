// src/index.js

const InMemoryTaskRepository = require('./infrastructure/repositories/InMemoryTaskRepository');
const createServer = require('./infrastructure/web/expressServer');

function main() {
  // Configuración de dependencias (inyección)
  const taskRepository = new InMemoryTaskRepository();

  const server = createServer({ taskRepository });

  server.start();
}

main();
