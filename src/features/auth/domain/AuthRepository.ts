import { AuthUser } from './AuthUser';

export interface AuthRepository {
  loginWithGoogle(): Promise<void>;
  logout(): Promise<void>;
  subscribeToAuthState(callback: (user: AuthUser | null) => void): () => void;
}
