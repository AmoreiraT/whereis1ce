import { FirebaseAuthDataSource } from '@/features/auth/data/FirebaseAuthDataSource';
import { AuthRepository } from '@/features/auth/domain/AuthRepository';
import { AuthUser } from '@/features/auth/domain/AuthUser';

export class FirebaseAuthRepository implements AuthRepository {
  constructor(private readonly dataSource: FirebaseAuthDataSource) {}

  loginWithGoogle(): Promise<void> {
    return this.dataSource.loginWithGoogle();
  }

  logout(): Promise<void> {
    return this.dataSource.logout();
  }

  subscribeToAuthState(callback: (user: AuthUser | null) => void): () => void {
    return this.dataSource.subscribeToAuthState(callback);
  }
}
