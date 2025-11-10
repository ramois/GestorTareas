import { Router } from 'express';
import { createTask, listTasks, updateTaskStatus } from '../controllers/taskController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Placeholder auth middleware; actualmente permite todas las peticiones.
router.use(authMiddleware);

router.post('/tasks', createTask);
router.get('/tasks', listTasks);
router.patch('/tasks/:id/status', updateTaskStatus);

export default router;
