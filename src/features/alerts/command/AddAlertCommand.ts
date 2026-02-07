import { NewAlertInput } from '@/features/alerts/domain/Alert';
import { AlertsRepository } from '@/features/alerts/domain/AlertsRepository';

export class AddAlertCommand {
  constructor(private readonly repository: AlertsRepository) {}

  execute(input: NewAlertInput): Promise<void> {
    return this.repository.saveAlert(input);
  }
}
