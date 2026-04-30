'use client';
import { NavigationProvider } from '@/lib/NavigationContext';
import MobileFrame from '@/components/MobileFrame';

export default function AppRoot() {
  return (
    <NavigationProvider>
      <MobileFrame />
    </NavigationProvider>
  );
}
