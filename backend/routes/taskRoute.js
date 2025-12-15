import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  createTask,
  deletTask,
  getTaskById,
  getTasks,
  updateTask,
} from '../controllers/taskController.js';

const taskRouter = express.Router();

taskRouter
  .route('/gp')
  .get(authMiddleware, getTasks)
  .post(authMiddleware, createTask);

taskRouter
  .route('/:id/gp')
  .get(authMiddleware, getTaskById)
  .put(authMiddleware, updateTask)
  .delete(authMiddleware, deletTask);

export default taskRouter;
