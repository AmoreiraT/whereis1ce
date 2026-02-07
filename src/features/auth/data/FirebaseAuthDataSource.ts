import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { getFirebaseAuth, googleProvider } from '@/core/firebaseAuth';
import { AuthUser } from '@/features/auth/domain/AuthUser';

export class FirebaseAuthDataSource {
  async loginWithGoogle(): Promise<void> {
    await signInWithPopup(getFirebaseAuth(), googleProvider);
  }

  async logout(): Promise<void> {
    await signOut(getFirebaseAuth());
  }

  subscribeToAuthState(callback: (user: AuthUser | null) => void): () => void {
    return onAuthStateChanged(getFirebaseAuth(), (firebaseUser) => {
      callback(mapFirebaseUser(firebaseUser));
    });
  }
}

function mapFirebaseUser(user: User | null): AuthUser | null {
  if (!user) {
    return null;
  }

  return {
    uid: user.uid,
    displayName: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
  };
}
