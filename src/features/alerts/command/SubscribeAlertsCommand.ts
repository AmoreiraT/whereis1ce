import { Alert } from '@/features/alerts/domain/Alert';
import { AlertsRepository } from '@/features/alerts/domain/AlertsRepository';

export class SubscribeAlertsCommand {
  constructor(private readonly repository: AlertsRepository) {}

  execute(callback: (alerts: Alert[]) => void): () => void {
    return this.repository.subscribeToAlerts(callback);
  }
}
