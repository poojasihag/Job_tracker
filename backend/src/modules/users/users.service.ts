import bcrypt from 'bcryptjs';
import { userRepository, UserRepository } from './users.repository';
import { RegisterDTO, LoginDTO } from './users.validation';
import { generateToken } from '../../lib/jwt';

export class UserService {
  constructor(private userRepo: UserRepository = userRepository) {}

  async register(data: RegisterDTO) {
    const existingUser = await this.userRepo.findByEmail(data.email);
    if (existingUser) {
      const error: any = new Error('Email is already registered');
      error.statusCode = 400;
      throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    const user = await this.userRepo.createUser({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });

    const token = generateToken({
      userId: (user._id as any).toString(),
      email: user.email,
    });

    return {
      user: {
        id: (user._id as any).toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    };
  }

  async login(data: LoginDTO) {
    const user = await this.userRepo.findByEmail(data.email);
    if (!user || !user.password) {
      const error: any = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
      const error: any = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const token = generateToken({
      userId: (user._id as any).toString(),
      email: user.email,
    });

    return {
      user: {
        id: (user._id as any).toString(),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    };
  }
}

export const userService = new UserService();
