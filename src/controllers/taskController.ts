import { Request, Response } from 'express';
import { TaskService } from '../services/taskService';
import { sanitizeString } from '../utils/validation';

const service = new TaskService();

export const createTask = async (req: Request, res: Response) => {
  try {
    const title = sanitizeString(req.body.title);
    const description = sanitizeString(req.body.description);
    const dueDateRaw = req.body.dueDate as string | undefined;
    // validaciones
    if (!title) return res.status(400).json({ error: 'title is required' });
    let dueDate: string | undefined = undefined;
    if (dueDateRaw) {
      const parsed = new Date(dueDateRaw);
      if (isNaN(parsed.getTime())) return res.status(400).json({ error: 'invalid dueDate' });
      dueDate = parsed.toISOString();
    }
    const task = await service.createTask(title, description, dueDate);
    return res.status(201).json(task);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
};

export const listTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await service.listTasks();
    return res.status(200).json(tasks);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const status = sanitizeString(req.body.status) as any;
    if (!['pending', 'in-progress', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'invalid status' });
    }
    const updated = await service.updateTaskStatus(id, status);
    return res.status(200).json(updated);
  } catch (err: any) {
    if (err.message === 'Task not found') return res.status(404).json({ error: err.message });
    return res.status(500).json({ error: err.message });
  }
};
