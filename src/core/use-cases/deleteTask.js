// src/core/use-cases/deleteTask.js

async function deleteTask({ taskRepository, id }) {
  const task = await taskRepository.findById(id);

  if (!task) {
    throw new Error('Tarea no encontrada');
  }

  await taskRepository.delete(id);

  return { message: 'Tarea eliminada correctamente' };
}

module.exports = deleteTask;
