import { Task, TaskStatus } from '../models/task';
import { TaskRepository } from '../repositories/taskRepository';
import { v4 as uuidv4 } from 'uuid';

export class TaskService {
  private repo: TaskRepository;

  constructor(repo?: TaskRepository) {
    this.repo = repo ?? new TaskRepository();
  }

  async listTasks(): Promise<Task[]> {
    return this.repo.getAll();
  }

  async createTask(title: string, description?: string, dueDate?: string): Promise<Task> {
    const now = new Date().toISOString();
    const task: Task = {
      id: uuidv4(),
      title,
      description,
      status: 'pending',
      dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
      createdAt: now,
      updatedAt: now,
    };
    return this.repo.create(task);
  }

  async updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.repo.getById(id);
    if (!task) throw new Error('Task not found');
    task.status = status;
    task.updatedAt = new Date().toISOString();
    return this.repo.update(task);
  }
}
