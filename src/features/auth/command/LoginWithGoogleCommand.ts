import { AuthRepository } from '@/features/auth/domain/AuthRepository';

export class LoginWithGoogleCommand {
  constructor(private readonly repository: AuthRepository) {}

  execute(): Promise<void> {
    return this.repository.loginWithGoogle();
  }
}
