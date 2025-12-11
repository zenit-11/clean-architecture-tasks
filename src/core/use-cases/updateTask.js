// src/core/use-cases/updateTask.js

async function updateTask({ taskRepository, id, data }) {
  const task = await taskRepository.findById(id);

  if (!task) {
    throw new Error('Tarea no encontrada');
  }

  task.update({
    title: data.title,
    description: data.description,
    completed: data.completed,
  });

  await taskRepository.save(task);

  return task;
}

module.exports = updateTask;
