'use client';
import { Map, Diamond, ConciergeBell, Shield, LayoutGrid, Search, Heart, User, Sparkles } from 'lucide-react';
import { useNavigation } from '@/lib/NavigationContext';

export default function BottomNav() {
  const { currentScreen, navigate } = useNavigation();

  const isSpecial = currentScreen === 'atelier' || currentScreen === 'vault' || currentScreen === 'concierge';

  if (isSpecial) {
    return (
      <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] rounded-full border border-primary-container/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-zinc-950/80 backdrop-blur-2xl z-50 flex justify-around items-center px-4 py-2">
        <button onClick={() => navigate('search')} className="flex flex-col items-center justify-center p-3 text-white/40 hover:text-white transition-all">
          <Map className="w-6 h-6" />
        </button>
        <button onClick={() => navigate('atelier')} className={`flex flex-col items-center justify-center p-3 transition-all ${currentScreen === 'atelier' ? 'text-primary drop-shadow-[0_0_8px_rgba(201,168,76,0.5)]' : 'text-white/40 hover:text-white'}`}>
          <Diamond className="w-6 h-6" />
        </button>
        <button onClick={() => navigate('vault')} className={`flex flex-col items-center justify-center p-3 transition-all scale-110 ${currentScreen === 'vault' ? 'text-primary drop-shadow-[0_0_8px_rgba(201,168,76,0.5)]' : 'text-white/40 hover:text-white'}`}>
          <Shield className="w-6 h-6" />
        </button>
        <button onClick={() => navigate('concierge')} className={`flex flex-col items-center justify-center p-3 transition-all scale-110 ${currentScreen === 'concierge' ? 'text-primary drop-shadow-[0_0_8px_rgba(201,168,76,0.5)]' : 'text-white/40 hover:text-white'}`}>
          <ConciergeBell className="w-6 h-6" />
        </button>
      </nav>
    );
  }

  return (
    <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] rounded-full border border-primary-container/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-zinc-950/80 backdrop-blur-2xl z-50 flex justify-around items-center px-4 py-2">
      <button onClick={() => navigate('home')} className={`flex flex-col items-center justify-center p-3 transition-all ${currentScreen === 'home' ? 'text-primary bg-primary/10 rounded-full scale-110' : 'text-white/40 hover:text-white'}`}>
        <LayoutGrid className="w-6 h-6" />
      </button>
      <button onClick={() => navigate('search')} className={`flex flex-col items-center justify-center p-3 transition-all ${currentScreen === 'search' ? 'text-primary bg-primary/10 rounded-full scale-110' : 'text-white/40 hover:text-white'}`}>
        <Search className="w-6 h-6" />
      </button>
      <button onClick={() => navigate('atelier')} className="flex flex-col items-center justify-center p-3 transition-all text-white/40 hover:text-white">
        <Sparkles className="w-6 h-6" />
      </button>
      <button onClick={() => navigate('profile')} className={`flex flex-col items-center justify-center p-3 transition-all ${currentScreen === 'profile' ? 'text-primary bg-primary/10 rounded-full scale-110' : 'text-white/40 hover:text-white'}`}>
        <User className="w-6 h-6" />
      </button>
    </nav>
  );
}
