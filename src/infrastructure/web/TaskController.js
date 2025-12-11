// src/infrastructure/web/TaskController.js

const createTask = require('../../core/use-cases/createTask');
const listTasks = require('../../core/use-cases/listTasks');
const updateTask = require('../../core/use-cases/updateTask');
const deleteTask = require('../../core/use-cases/deleteTask');

function TaskController({ taskRepository }) {
  return {
    create: async (req, res) => {
      try {
        const task = await createTask({
          taskRepository,
          data: req.body,
        });
        res.status(201).json(task);
      } catch (error) {
        res.status(400).json({ error: error.message });
      }
    },

    list: async (req, res) => {
      const tasks = await listTasks({ taskRepository });
      res.json(tasks);
    },

    update: async (req, res) => {
      const id = req.params.id;
      try {
        const task = await updateTask({
          taskRepository,
          id,
          data: req.body,
        });
        res.json(task);
      } catch (error) {
        res.status(404).json({ error: error.message });
      }
    },

    delete: async (req, res) => {
      const id = req.params.id;
      try {
        const result = await deleteTask({ taskRepository, id });
        res.json(result);
      } catch (error) {
        res.status(404).json({ error: error.message });
      }
    },
  };
}

module.exports = TaskController;
