import { Request, Response } from 'express';
import { userService } from './users.service';
import { registerSchema, loginSchema } from './users.validation';

export class UserController {
  register = async (req: Request, res: Response): Promise<void> => {
    const parseResult = registerSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({
        message: 'Validation error',
        errors: parseResult.error.errors.map((e) => e.message),
      });
      return;
    }

    const result = await userService.register(parseResult.data);
    res.status(201).json({
      message: 'Registration successful',
      data: result,
    });
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const parseResult = loginSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({
        message: 'Validation error',
        errors: parseResult.error.errors.map((e) => e.message),
      });
      return;
    }

    const result = await userService.login(parseResult.data);
    res.status(200).json({
      message: 'Login successful',
      data: result,
    });
  };
}

export const userController = new UserController();
