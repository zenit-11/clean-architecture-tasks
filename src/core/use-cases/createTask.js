// src/core/use-cases/createTask.js

const Task = require('../entities/Task');

async function createTask({ taskRepository, data }) {
  const task = new Task({
    id: await taskRepository.nextId(),
    title: data.title,
    description: data.description,
  });

  await taskRepository.save(task);

  return task;
}

module.exports = createTask;
