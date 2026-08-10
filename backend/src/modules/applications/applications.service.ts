import { applicationRepository, ApplicationRepository } from './applications.repository';
import { CreateApplicationDTO, UpdateApplicationDTO } from './applications.validation';

export class ApplicationService {
  constructor(private appRepo: ApplicationRepository = applicationRepository) {}

  async createApplication(userId: string, data: CreateApplicationDTO) {
    return this.appRepo.create(userId, data);
  }

  async getUserApplications(userId: string) {
    return this.appRepo.findAllByUser(userId);
  }

  async getApplicationById(id: string, userId: string) {
    const application = await this.appRepo.findByIdAndUser(id, userId);
    if (!application) {
      const error: any = new Error('Application not found');
      error.statusCode = 404;
      throw error;
    }
    return application;
  }

  async updateApplication(id: string, userId: string, data: UpdateApplicationDTO) {
    const updated = await this.appRepo.updateByIdAndUser(id, userId, data);
    if (!updated) {
      const error: any = new Error('Application not found or unauthorized');
      error.statusCode = 404;
      throw error;
    }
    return updated;
  }

  async deleteApplication(id: string, userId: string) {
    const deleted = await this.appRepo.deleteByIdAndUser(id, userId);
    if (!deleted) {
      const error: any = new Error('Application not found or unauthorized');
      error.statusCode = 404;
      throw error;
    }
    return { id: (deleted._id as any).toString() };
  }
}

export const applicationService = new ApplicationService();
