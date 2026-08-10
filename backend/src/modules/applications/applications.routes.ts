import { Router } from 'express';
import { applicationController } from './applications.controller';
import { authenticateJWT } from '../../middleware/auth.middleware';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();

router.use(authenticateJWT);

router.get('/', asyncHandler(applicationController.getAll));
router.get('/:id', asyncHandler(applicationController.getOne));
router.post('/', asyncHandler(applicationController.create));
router.put('/:id', asyncHandler(applicationController.update));
router.delete('/:id', asyncHandler(applicationController.delete));

export default router;
