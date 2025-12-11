// src/infrastructure/web/expressServer.js

const express = require('express');
const TaskController = require('./TaskController');

function createServer({ taskRepository }) {
  const app = express();
  const port = process.env.PORT || 3000;

  // Middleware para JSON
  app.use(express.json());

  // Instanciamos el controlador
  const taskController = TaskController({ taskRepository });

  // Rutas
  app.get('/tasks', taskController.list);
  app.post('/tasks', taskController.create);
  app.put('/tasks/:id', taskController.update);
  app.delete('/tasks/:id', taskController.delete);

  // Ruta de prueba
  app.get('/', (req, res) => {
    res.send('API Clean Architecture - Tasks');
  });

  return {
    start() {
      app.listen(port, () => {
        console.log(`Servidor escuchando en http://localhost:${port}`);
      });
    },
  };
}

module.exports = createServer;
