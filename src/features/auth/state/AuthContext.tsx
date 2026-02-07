/* eslint-disable react-refresh/only-export-components */
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { LoginWithGoogleCommand } from '@/features/auth/command/LoginWithGoogleCommand';
import { LogoutCommand } from '@/features/auth/command/LogoutCommand';
import { FirebaseAuthDataSource } from '@/features/auth/data/FirebaseAuthDataSource';
import { AuthUser } from '@/features/auth/domain/AuthUser';
import { FirebaseAuthRepository } from '@/features/auth/repository/FirebaseAuthRepository';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const dataSource = useMemo(() => new FirebaseAuthDataSource(), []);
  const repository = useMemo(() => new FirebaseAuthRepository(dataSource), [dataSource]);
  const loginCommand = useMemo(() => new LoginWithGoogleCommand(repository), [repository]);
  const logoutCommand = useMemo(() => new LogoutCommand(repository), [repository]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = repository.subscribeToAuthState((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, [repository]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: () => loginCommand.execute(),
      logout: () => logoutCommand.execute(),
    }),
    [loading, loginCommand, logoutCommand, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
