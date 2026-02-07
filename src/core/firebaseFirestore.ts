import { getFirestore } from 'firebase/firestore';
import { firebaseApp } from '@/core/firebase';

export const db = getFirestore(firebaseApp);
