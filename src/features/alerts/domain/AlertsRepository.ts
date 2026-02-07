import { Alert, NewAlertInput } from './Alert';

export interface AlertsRepository {
  saveAlert(input: NewAlertInput): Promise<void>;
  subscribeToAlerts(callback: (alerts: Alert[]) => void): () => void;
}
