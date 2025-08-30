import { Router } from 'express';
import {
  getCars, getCar, addCar, updateCarStatus, deleteCar
} from '../controllers/carController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getCars);
router.get('/:id', getCar);
router.post('/', authenticateToken, requireAdmin, addCar);
router.put('/:id', authenticateToken, requireAdmin, updateCarStatus);
router.delete('/:id', authenticateToken, requireAdmin, deleteCar);

export default router;