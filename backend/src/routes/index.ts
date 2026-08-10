import { Router } from 'express';
import userRoutes from '../modules/users/users.routes';
import applicationRoutes from '../modules/applications/applications.routes';

const router = Router();

router.use('/auth', userRoutes);
router.use('/applications', applicationRoutes);

export default router;
