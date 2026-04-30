'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { motion, AnimatePresence } from 'motion/react';
import Splash from '@/components/screens/Splash';
import Home from '@/components/screens/Home';
import Search from '@/components/screens/Search';
import Profile from '@/components/screens/Profile';
import Cart from '@/components/screens/Cart';
import Vault from '@/components/screens/Vault';
import Concierge from '@/components/screens/Concierge';
import ProductDetail from '@/components/screens/ProductDetail';
import Atelier from '@/components/screens/Atelier';
import BottomNav from '@/components/BottomNav';
import TopNav from '@/components/TopNav';

export default function MobileFrame() {
  const { currentScreen } = useNavigation();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <Splash key="splash" />;
      case 'home': return <Home key="home" />;
      case 'search': return <Search key="search" />;
      case 'profile': return <Profile key="profile" />;
      case 'cart': return <Cart key="cart" />;
      case 'vault': return <Vault key="vault" />;
      case 'concierge': return <Concierge key="concierge" />;
      case 'product_detail': return <ProductDetail key="pd" />;
      case 'atelier': return <Atelier key="atelier" />;
      default: return <Home key="home" />;
    }
  };

  const showNav = currentScreen !== 'splash' && currentScreen !== 'cart';
  
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-0 md:p-8 relative">
      <div className="w-full h-[100dvh] md:w-[430px] md:h-[932px] md:rounded-[3rem] overflow-hidden relative shadow-[0_0_100px_rgba(0,0,0,1)] md:border-[6px] border-zinc-900 bg-background flex flex-col mx-auto">
        
        {/* Global Noise Layer inside frame */}
        <div className="absolute inset-0 pointer-events-none z-[1] bg-noise mix-blend-screen opacity-50"></div>
        
        {currentScreen !== 'splash' && currentScreen !== 'cart' && <TopNav />}
        
        <div className="flex-1 w-full h-full relative overflow-y-auto hide-scrollbar z-10 pt-[80px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className={`min-h-full ${currentScreen === 'splash' || currentScreen === 'cart' || currentScreen === 'product_detail' ? '!pt-0' : ''}`}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
