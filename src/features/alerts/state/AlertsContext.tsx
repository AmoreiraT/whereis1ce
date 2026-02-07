/* eslint-disable react-refresh/only-export-components */
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { AddAlertCommand } from '@/features/alerts/command/AddAlertCommand';
import { SubscribeAlertsCommand } from '@/features/alerts/command/SubscribeAlertsCommand';
import { FirestoreAlertsDataSource } from '@/features/alerts/data/FirestoreAlertsDataSource';
import { Alert, NewAlertInput } from '@/features/alerts/domain/Alert';
import { FirestoreAlertsRepository } from '@/features/alerts/repository/FirestoreAlertsRepository';

interface AlertsContextValue {
  alerts: Alert[];
  loading: boolean;
  createAlert: (input: NewAlertInput) => Promise<void>;
}

const AlertsContext = createContext<AlertsContextValue | undefined>(undefined);

export function AlertsProvider({ children }: PropsWithChildren) {
  const dataSource = useMemo(() => new FirestoreAlertsDataSource(), []);
  const repository = useMemo(() => new FirestoreAlertsRepository(dataSource), [dataSource]);
  const addCommand = useMemo(() => new AddAlertCommand(repository), [repository]);
  const subscribeCommand = useMemo(() => new SubscribeAlertsCommand(repository), [repository]);

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeCommand.execute((nextAlerts) => {
      setAlerts(nextAlerts);
      setLoading(false);
    });

    return unsubscribe;
  }, [subscribeCommand]);

  const value = useMemo<AlertsContextValue>(
    () => ({
      alerts,
      loading,
      createAlert: (input: NewAlertInput) => addCommand.execute(input),
    }),
    [addCommand, alerts, loading],
  );

  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>;
}

export function useAlerts(): AlertsContextValue {
  const context = useContext(AlertsContext);
  if (!context) {
    throw new Error('useAlerts must be used inside AlertsProvider');
  }
  return context;
}
