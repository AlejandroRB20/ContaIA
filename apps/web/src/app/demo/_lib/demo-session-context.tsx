'use client';

/**
 * Estado de sesión simulada del prototipo `/demo` — únicamente en memoria
 * (se reinicia al recargar la página), sin cookies ni backend real. Vive
 * fuera de `use-session-store.ts` (el store real de sesión de ContaIA) para
 * no mezclar el estado de demostración con el de la aplicación productiva.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { DemoCompany } from './types';

interface DemoSessionState {
  readonly isAuthenticated: boolean;
  readonly selectedCompany: DemoCompany | null;
  readonly login: () => void;
  readonly logout: () => void;
  readonly selectCompany: (company: DemoCompany) => void;
  readonly clearCompany: () => void;
}

const DemoSessionContext = createContext<DemoSessionState | null>(null);

export function DemoSessionProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<DemoCompany | null>(null);

  const login = useCallback(() => setIsAuthenticated(true), []);
  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setSelectedCompany(null);
  }, []);
  const selectCompany = useCallback((company: DemoCompany) => setSelectedCompany(company), []);
  const clearCompany = useCallback(() => setSelectedCompany(null), []);

  const value = useMemo<DemoSessionState>(
    () => ({ isAuthenticated, selectedCompany, login, logout, selectCompany, clearCompany }),
    [isAuthenticated, selectedCompany, login, logout, selectCompany, clearCompany],
  );

  return <DemoSessionContext.Provider value={value}>{children}</DemoSessionContext.Provider>;
}

export function useDemoSession(): DemoSessionState {
  const context = useContext(DemoSessionContext);
  if (!context) {
    throw new Error('useDemoSession debe usarse dentro de <DemoSessionProvider>.');
  }
  return context;
}
