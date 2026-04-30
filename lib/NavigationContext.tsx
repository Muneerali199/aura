'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

export type ScreenName = 'splash' | 'home' | 'search' | 'product_detail' | 'atelier' | 'cart' | 'vault' | 'profile' | 'concierge';

interface NavigationState {
  screen: ScreenName;
  params?: any;
}

interface NavigationContextType {
  currentScreen: ScreenName;
  params?: any;
  navigate: (screen: ScreenName, params?: any) => void;
  goBack: () => void;
}

export const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<NavigationState[]>([{ screen: 'splash' }]);
  
  const current = history[history.length - 1];

  const navigate = (screen: ScreenName, params?: any) => {
    setHistory(prev => [...prev, { screen, params }]);
  };

  const goBack = () => {
    setHistory(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  };

  return (
    <NavigationContext.Provider value={{ currentScreen: current.screen, params: current.params, navigate, goBack }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within NavigationProvider');
  return context;
}
