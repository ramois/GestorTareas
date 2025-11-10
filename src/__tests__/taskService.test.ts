import { TaskService } from '../services/taskService';
import { Task } from '../models/task';

// Mock repository que implementa los métodos usados por TaskService
class MockRepo {
  private store: Task[] = [];

  async getAll() { return this.store; }
  async getById(id: string) { return this.store.find(s => s.id === id) ?? null; }
  async create(task: Task) { this.store.push(task); return task; }
  async update(task: Task) {
    const idx = this.store.findIndex(s => s.id === task.id);
    if (idx === -1) throw new Error('Task not found');
    this.store[idx] = task;
    return task;
  }
}

describe('TaskService (happy path)', () => {
  it('creates, lists and updates task status', async () => {
    const repo = new MockRepo() as any;
    const svc = new TaskService(repo);

  const due = new Date().toISOString();
  const created = await svc.createTask('Test title', 'desc', due);
    expect(created).toHaveProperty('id');
    expect(created.status).toBe('pending');
  expect(created.dueDate).toBeDefined();

    const list = await svc.listTasks();
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBe(1);

    const updated = await svc.updateTaskStatus(created.id, 'in-progress');
    expect(updated.status).toBe('in-progress');
    expect(updated.updatedAt).toBeDefined();
  });
});
