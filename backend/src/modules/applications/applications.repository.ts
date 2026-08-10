import { ApplicationModel, IApplication } from './applications.model';

export class ApplicationRepository {
  async create(userId: string, data: Partial<IApplication>): Promise<IApplication> {
    const application = new ApplicationModel({
      ...data,
      user: userId,
    });
    return application.save();
  }

  async findAllByUser(userId: string): Promise<IApplication[]> {
    return ApplicationModel.find({ user: userId }).sort({ createdAt: -1 });
  }

  async findByIdAndUser(id: string, userId: string): Promise<IApplication | null> {
    return ApplicationModel.findOne({ _id: id, user: userId });
  }

  async updateByIdAndUser(
    id: string,
    userId: string,
    data: Partial<IApplication>
  ): Promise<IApplication | null> {
    return ApplicationModel.findOneAndUpdate(
      { _id: id, user: userId },
      { $set: data },
      { new: true, runValidators: true }
    );
  }

  async deleteByIdAndUser(id: string, userId: string): Promise<IApplication | null> {
    return ApplicationModel.findOneAndDelete({ _id: id, user: userId });
  }
}

export const applicationRepository = new ApplicationRepository();
