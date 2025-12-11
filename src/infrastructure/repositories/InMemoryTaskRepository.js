// src/infrastructure/repositories/InMemoryTaskRepository.js

class InMemoryTaskRepository {
  constructor() {
    this.tasks = [];
    this.currentId = 1;
  }

  async nextId() {
    return this.currentId++;
  }

  async save(task) {
    const index = this.tasks.findIndex(t => t.id === task.id);
    if (index === -1) {
      this.tasks.push(task);
    } else {
      this.tasks[index] = task;
    }
  }

  async findAll() {
    // devolvemos una copia para no exponer el array interno
    return [...this.tasks];
  }

  async findById(id) {
    id = Number(id);
    return this.tasks.find(t => t.id === id) || null;
  }

  async delete(id) {
    id = Number(id);
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}

module.exports = InMemoryTaskRepository;
