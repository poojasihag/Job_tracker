import { Response } from 'express';
import { AuthenticatedRequest } from '../../middleware/auth.middleware';
import { applicationService } from './applications.service';
import { createApplicationSchema, updateApplicationSchema } from './applications.validation';

export class ApplicationController {
  getAll = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user!.userId;
    const applications = await applicationService.getUserApplications(userId);
    res.status(200).json({
      message: 'Applications retrieved successfully',
      data: applications,
    });
  };

  getOne = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user!.userId;
    const id = req.params.id as string;
    const application = await applicationService.getApplicationById(id, userId);
    res.status(200).json({
      message: 'Application retrieved successfully',
      data: application,
    });
  };

  create = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user!.userId;
    const parseResult = createApplicationSchema.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({
        message: 'Validation error',
        errors: parseResult.error.errors.map((e) => e.message),
      });
      return;
    }

    const application = await applicationService.createApplication(userId, parseResult.data);
    res.status(201).json({
      message: 'Application created successfully',
      data: application,
    });
  };

  update = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user!.userId;
    const id = req.params.id as string;
    const parseResult = updateApplicationSchema.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({
        message: 'Validation error',
        errors: parseResult.error.errors.map((e) => e.message),
      });
      return;
    }

    const updated = await applicationService.updateApplication(id, userId, parseResult.data);
    res.status(200).json({
      message: 'Application updated successfully',
      data: updated,
    });
  };

  delete = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user!.userId;
    const id = req.params.id as string;
    const result = await applicationService.deleteApplication(id, userId);
    res.status(200).json({
      message: 'Application deleted successfully',
      data: result,
    });
  };
}

export const applicationController = new ApplicationController();
