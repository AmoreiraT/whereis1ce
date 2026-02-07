import { FirestoreAlertsDataSource } from '@/features/alerts/data/FirestoreAlertsDataSource';
import { Alert, NewAlertInput } from '@/features/alerts/domain/Alert';
import { AlertsRepository } from '@/features/alerts/domain/AlertsRepository';

export class FirestoreAlertsRepository implements AlertsRepository {
  constructor(private readonly dataSource: FirestoreAlertsDataSource) {}

  saveAlert(input: NewAlertInput): Promise<void> {
    return this.dataSource.saveAlert(input);
  }

  subscribeToAlerts(callback: (alerts: Alert[]) => void): () => void {
    return this.dataSource.subscribeToAlerts(callback);
  }
}
