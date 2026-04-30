'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { Mic, Camera } from 'lucide-react';
import Image from 'next/image';

export default function Search() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full flex-grow pt-8 pb-32 px-6 flex flex-col items-center">
      
      {/* Search Header & Input */}
      <div className="w-full mb-16 flex flex-col items-center">
        <div className="w-full relative group">
          <input 
            type="text" 
            placeholder="Discover artifacts..." 
            className="w-full bg-transparent border-b border-white/20 focus:border-primary-container leading-none py-4 px-2 font-serif text-[28px] text-center text-on-surface placeholder:text-white/20 outline-none transition-colors duration-500 peer"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 peer-focus:text-primary-container transition-colors duration-500">
            <Mic className="w-6 h-6" />
          </div>
          <div className="absolute inset-0 -z-10 bg-primary-container/0 peer-focus:bg-primary-container/5 blur-3xl transition-all duration-700 rounded-full"></div>
        </div>
      </div>

      {/* Visual Search Card */}
      <div className="w-full mb-16">
        <div className="bg-surface-container/40 backdrop-blur-[20px] border border-primary-container/30 gold-dust rounded-xl p-8 flex items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary-container/60 transition-colors duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col items-center gap-4 relative z-10">
            <Camera className="w-12 h-12 text-primary-container" />
            <span className="font-sans text-[12px] font-semibold text-primary-container uppercase tracking-widest">Search by Photo</span>
          </div>
        </div>
      </div>

      {/* Trending Section */}
      <div className="w-full mb-16">
        <h2 className="font-serif text-[28px] text-on-surface mb-8">Trending in Your World</h2>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-8 snap-x relative -mx-6 px-6">
          
          <div onClick={() => navigate('product_detail')} className="min-w-[280px] aspect-[3/4] relative rounded-lg overflow-hidden snap-center group cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY8q8zVbI35tIGHaWAsF46myrUkrCZS_fSEp3_0P1Z2-e8CzvGHi6WO2_GADh8WKBi6hzgCDN8gJxOk61k8R2MyUwkoVMZ8sWbAXK3YhbkesWxytMWmzZ0476xyRnK6B76d5H-YwGxlnSLdcGXsSs96VXyugKPj_swyO4YGXEB6PvV5rrICpeG8FKKCE-Zbg6e2IhTATvavEOZPgvAQDQSWxnN-nYe93SL6oIJCbHkJ2VGZEG9x-4bRPDwGrx3LQpthCEzskZ4fr4" alt="Trending" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <span className="font-sans text-[10px] font-semibold text-primary-container uppercase tracking-widest mb-2 block">Horology</span>
              <h3 className="font-serif text-[24px] text-on-surface mb-2">Mechanical Art</h3>
              <span className="font-sans text-[14px] text-white/50">24 Artifacts</span>
            </div>
          </div>

          <div className="min-w-[280px] aspect-[3/4] relative rounded-lg overflow-hidden snap-center group cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgkwI8_GiMFQJBtn-IwkwYKSKQx_xKufgMAXxzeWynfMKEsIruHE5PJsOOn2t_e0ymf6hRJm4u0dmz2FeHiyzMT8Zh0fZqCiKqbMrsWYj3BVGfebs5ukJj7DCdq1his-3mo0xdxXY5OmzmoIYqzoYjrUXEQnvQk4TrCcDA3PPJC6ZN40JPgEGSJJv19iD7ph2JB18CtbU28jitGaD0Y49OevlVFiMnmbzqGmsfQcmS-dgTP8K0yK9HFbDYJpPRtvIfuuDPpQqstPo" alt="Trending" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <span className="font-sans text-[10px] font-semibold text-primary-container uppercase tracking-widest mb-2 block">Leather Goods</span>
              <h3 className="font-serif text-[24px] text-on-surface mb-2">Structural Form</h3>
              <span className="font-sans text-[14px] text-white/50">12 Artifacts</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* AI Concierge Section */}
      <div className="w-full mb-10" onClick={() => navigate('concierge')}>
        <div className="bg-surface-container/40 backdrop-blur-[20px] gold-dust rounded-2xl p-8 relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] border border-primary/20">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary-container/10 rounded-full blur-[100px] -z-10"></div>
          
          <div className="flex flex-col items-start gap-4 mb-6">
            <h3 className="font-serif text-[24px] text-on-surface">Concierge</h3>
            <p className="font-sans text-[16px] text-white/70">Tell me what you&apos;re looking for...</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-full border border-white/20 bg-white/5 font-sans text-[10px] font-semibold text-on-surface tracking-wider">
              Gift under $50K
            </button>
            <button className="px-4 py-2 rounded-full border border-white/20 bg-white/5 font-sans text-[10px] font-semibold text-on-surface tracking-wider">
              Investment Pieces
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
