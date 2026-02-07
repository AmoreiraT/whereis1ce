import { Auth, GoogleAuthProvider, getAuth } from 'firebase/auth';
import { firebaseApp } from '@/core/firebase';

export const googleProvider = new GoogleAuthProvider();

let authInstance: Auth | null = null;

export function getFirebaseAuth(): Auth {
  if (!authInstance) {
    authInstance = getAuth(firebaseApp);
  }

  return authInstance;
}
