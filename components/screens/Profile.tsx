'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { Archive, Fingerprint, ConciergeBell, Ticket, Settings, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Profile() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full flex-grow pt-4 pb-32 px-6 flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="relative w-full rounded-xl overflow-hidden mb-8 shadow-[0_50px_100px_rgba(0,0,0,1.0)] bg-surface-container-low border border-primary-container/10">
        <div className="relative z-10 flex flex-col items-center justify-center py-12">
          <div className="w-28 h-28 rounded-full border border-primary-container p-1 mb-6 relative shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            <Image 
              unoptimized
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyOc1H92OEMwG1iMp0T4-28g46SGlsandvkNXV8-i0lriBhM_mANFZPsUAp7z6cIGg7M0_DAEbVi3E_nTlgcf1BfLGJ5k3il_mPHo7kZpxH1G7XXwdn4xobiMcuN32F85sLz09ZtnYuYWeJuigG0mgJy3pKxZpDtugD_1a9BONF347qqkEoF3lKRN9p2oByW8CqbfJWpqvNhYQogL_EF5qAhRHDGF3GmQeAhFn345P01g9Eiq3BNltPH-gCwbbeqieI6QT8k7oQXw"
              alt="User Avatar"
              fill
               className="rounded-full object-cover"
            />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-surface-container border border-primary-container/30 px-3 py-1 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
              <span className="font-sans text-[8px] font-semibold text-primary-container uppercase whitespace-nowrap tracking-widest">Obsidian Member</span>
            </div>
          </div>
          <h2 className="font-serif text-[32px] text-on-surface mb-2">Eleanor Vance</h2>
          <p className="font-sans text-[12px] text-on-surface-variant text-center max-w-[250px] mx-auto mt-2 leading-relaxed">Member since 2021. Collector of brutalist fine jewelry and avant-garde horology.</p>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-3 gap-3 w-full mb-10">
        <div className="bg-surface-container/40 backdrop-blur-[20px] border border-primary-container/15 rounded-lg py-5 px-2 flex flex-col items-center shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
          <span className="font-serif text-[24px] text-on-surface mb-1">12</span>
          <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">Orders</span>
        </div>
        <div className="bg-surface-container/40 backdrop-blur-[20px] border border-primary-container/15 rounded-lg py-5 px-2 flex flex-col items-center shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
          <span className="font-serif text-[24px] text-on-surface mb-1">48</span>
          <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">Wishlist</span>
        </div>
        <div className="bg-surface-container/40 backdrop-blur-[20px] border border-primary-container/15 rounded-lg py-5 px-2 flex flex-col items-center shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
          <span className="font-serif text-[24px] text-on-surface mb-1">2.4k</span>
          <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">Points</span>
        </div>
      </section>

      {/* Menu List */}
      <section className="w-full flex-grow flex flex-col">
        <div onClick={() => navigate('vault')} className="flex items-center justify-between py-5 border-b border-outline-variant hover:border-primary-container transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <Archive className="w-5 h-5 text-on-surface-variant" />
            <span className="font-sans text-[16px] text-on-surface">My Vault</span>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant" />
        </div>
        <div className="flex items-center justify-between py-5 border-b border-outline-variant hover:border-primary-container transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <Fingerprint className="w-5 h-5 text-on-surface-variant" />
            <span className="font-sans text-[16px] text-on-surface">Style DNA</span>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant" />
        </div>
        <div onClick={() => navigate('concierge')} className="flex items-center justify-between py-5 border-b border-outline-variant hover:border-primary-container transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <ConciergeBell className="w-5 h-5 text-on-surface-variant" />
            <span className="font-sans text-[16px] text-on-surface">Concierge Access</span>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant" />
        </div>
        <div className="flex items-center justify-between py-5 border-b border-outline-variant hover:border-primary-container transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <Ticket className="w-5 h-5 text-on-surface-variant" />
            <span className="font-sans text-[16px] text-on-surface">VIP Events</span>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant" />
        </div>
        <div className="flex items-center justify-between py-5 border-b border-outline-variant hover:border-primary-container transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <Settings className="w-5 h-5 text-on-surface-variant" />
            <span className="font-sans text-[16px] text-on-surface">Settings</span>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant" />
        </div>
        
        <div className="mt-10 mb-8 w-full">
          <button className="w-full border border-primary-container py-4 font-sans text-[12px] font-semibold text-on-surface uppercase tracking-[0.15em] shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
            Sign Out
          </button>
        </div>
      </section>
      
      {/* Version Footer */}
      <div className="text-center opacity-40">
        <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">AURA V.2.4.1</span>
      </div>

    </div>
  );
}
