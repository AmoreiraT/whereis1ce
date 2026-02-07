import {
  QuerySnapshot,
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/core/firebaseFirestore';
import { Alert, AlertType, NewAlertInput } from '@/features/alerts/domain/Alert';

const ALERTS_COLLECTION = 'alerts';

export class FirestoreAlertsDataSource {
  async saveAlert(input: NewAlertInput): Promise<void> {
    await addDoc(collection(db, ALERTS_COLLECTION), {
      type: input.type,
      description: input.description,
      radius: input.radius,
      lat: input.location.lat,
      lng: input.location.lng,
      userId: input.userId ?? 'anonymous',
      createdAt: serverTimestamp(),
    });
  }

  subscribeToAlerts(callback: (alerts: Alert[]) => void): () => void {
    const alertsQuery = query(collection(db, ALERTS_COLLECTION), orderBy('createdAt', 'desc'));

    return onSnapshot(alertsQuery, (snapshot) => {
      callback(this.mapSnapshot(snapshot));
    });
  }

  private mapSnapshot(snapshot: QuerySnapshot): Alert[] {
    return snapshot.docs
      .map((doc) => {
        const data = doc.data();
        const coords = extractCoordinates(data);

        if (!coords) {
          return null;
        }

        return {
          id: doc.id,
          type: normalizeAlertType(data.type),
          description: String(data.description ?? ''),
          radius: Number(data.radius ?? 100),
          location: coords,
          createdAt:
            typeof data.createdAt?.toMillis === 'function' ? Number(data.createdAt.toMillis()) : null,
          userId: String(data.userId ?? ''),
        } satisfies Alert;
      })
      .filter((alert): alert is Alert => alert !== null);
  }
}

function normalizeAlertType(value: unknown): AlertType {
  if (value === 'inspection' || value === 'checkpoint' || value === 'rights' || value === 'support') {
    return value;
  }

  return 'inspection';
}

function extractCoordinates(data: Record<string, unknown>): { lat: number; lng: number } | null {
  const rootLat = toFiniteNumber(data.lat);
  const rootLng = toFiniteNumber(data.lng);
  if (rootLat !== null && rootLng !== null) {
    return { lat: rootLat, lng: rootLng };
  }

  const location = data.location as Record<string, unknown> | undefined;
  if (!location) {
    return null;
  }

  const nestedLat =
    toFiniteNumber(location.lat) ??
    toFiniteNumber(location.latitude) ??
    toFiniteNumber(location._lat) ??
    toFiniteNumber(location._latitude);
  const nestedLng =
    toFiniteNumber(location.lng) ??
    toFiniteNumber(location.longitude) ??
    toFiniteNumber(location._long) ??
    toFiniteNumber(location._longitude);

  if (nestedLat === null || nestedLng === null) {
    return null;
  }

  return { lat: nestedLat, lng: nestedLng };
}

function toFiniteNumber(value: unknown): number | null {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}
