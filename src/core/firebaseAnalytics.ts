import { firebaseApp } from '@/core/firebase';

let initialized = false;

export async function initializeFirebaseAnalytics(): Promise<void> {
  if (initialized || typeof window === 'undefined') {
    return;
  }

  const analyticsModule = await import('firebase/analytics');
  const supported = await analyticsModule.isSupported();

  if (supported) {
    analyticsModule.getAnalytics(firebaseApp);
  }

  initialized = true;
}
