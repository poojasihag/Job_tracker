import { Router } from 'express';
import { userController } from './users.controller';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.post('/register', asyncHandler(userController.register));
router.post('/login', asyncHandler(userController.login));

export default router;
