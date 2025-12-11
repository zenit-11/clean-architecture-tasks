// src/core/entities/Task.js

class Task {
  constructor({ id, title, description, completed = false, createdAt = new Date() }) {
    if (!title || title.trim() === '') {
      throw new Error('El título de la tarea es obligatorio');
    }

    this.id = id;
    this.title = title.trim();
    this.description = description ? description.trim() : '';
    this.completed = completed;
    this.createdAt = createdAt;
  }

  markAsCompleted() {
    this.completed = true;
  }

  update({ title, description, completed }) {
    if (title !== undefined) {
      if (title.trim() === '') {
        throw new Error('El título de la tarea no puede estar vacío');
      }
      this.title = title.trim();
    }

    if (description !== undefined) {
      this.description = description.trim();
    }

    if (completed !== undefined) {
      this.completed = !!completed;
    }
  }
}

module.exports = Task;
