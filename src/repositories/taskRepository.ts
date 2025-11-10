import fs from 'fs/promises';
import path from 'path';
import { Task } from '../models/task';

export class TaskRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(__dirname, '../../data/tasks.json');
  }

  private async readFile(): Promise<Task[]> {
    try {
      const content = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(content) as Task[];
    } catch (err) {
      // Si no existe archivo, devolver lista vacía
      return [];
    }
  }

  private async writeFile(data: Task[]): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf8');
  }

  async getAll(): Promise<Task[]> {
    return this.readFile();
  }

  async getById(id: string): Promise<Task | null> {
    const all = await this.readFile();
    return all.find((t) => t.id === id) ?? null;
  }

  async create(task: Task): Promise<Task> {
    const all = await this.readFile();
    all.push(task);
    await this.writeFile(all);
    return task;
  }

  async update(updated: Task): Promise<Task> {
    const all = await this.readFile();
    const idx = all.findIndex((t) => t.id === updated.id);
    if (idx === -1) throw new Error('Task not found');
    all[idx] = updated;
    await this.writeFile(all);
    return updated;
  }
}
