// src/core/use-cases/listTasks.js

async function listTasks({ taskRepository }) {
  const tasks = await taskRepository.findAll();
  return tasks;
}

module.exports = listTasks;
