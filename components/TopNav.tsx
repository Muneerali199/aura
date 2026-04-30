'use client';
import { Menu, ShoppingBag } from 'lucide-react';
import { useNavigation } from '@/lib/NavigationContext';

export default function TopNav() {
  const { currentScreen, navigate } = useNavigation();
  
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-xl border-b border-primary-container/10">
      <div className="flex justify-between items-center w-full px-6 py-5">
        <button className="text-white/70 hover:text-primary transition-colors duration-500">
          <Menu className="w-6 h-6" />
        </button>
        <div 
          onClick={() => navigate('home')}
          className="text-xl font-serif tracking-[0.2em] text-primary uppercase italic cursor-pointer font-bold"
        >
          AURA
        </div>
        <button 
           onClick={() => navigate('cart')}
           className="text-white/70 hover:text-primary transition-colors duration-500 relative"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
