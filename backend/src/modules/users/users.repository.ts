import { UserModel, IUser } from './users.model';

export class UserRepository {
  async findByEmail(email: string): Promise<IUser | null> {
    return UserModel.findOne({ email: email.toLowerCase() });
  }

  async findById(id: string): Promise<IUser | null> {
    return UserModel.findById(id);
  }

  async createUser(userData: { name: string; email: string; password?: string }): Promise<IUser> {
    const user = new UserModel(userData);
    return user.save();
  }
}

export const userRepository = new UserRepository();
