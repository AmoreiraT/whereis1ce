import { AuthRepository } from '@/features/auth/domain/AuthRepository';

export class LogoutCommand {
  constructor(private readonly repository: AuthRepository) {}

  execute(): Promise<void> {
    return this.repository.logout();
  }
}
