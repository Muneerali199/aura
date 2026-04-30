'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { ChevronLeft, Plus, Minus, X, Lock } from 'lucide-react';
import Image from 'next/image';

export default function Cart() {
  const { navigate, goBack } = useNavigation();

  return (
    <div className="w-full min-h-full bg-background relative pb-32 pt-[80px]">
      <div className="fixed inset-0 pointer-events-none bg-luxury-pattern z-0 opacity-50"></div>
      
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-primary-container/10 px-6 py-5 flex items-center justify-between">
        <button onClick={goBack} className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span className="font-sans text-[10px] font-semibold uppercase tracking-wider">RETURN</span>
        </button>
        <div className="font-serif text-[18px] text-primary tracking-[0.2em] uppercase italic">
            AURA
        </div>
        <div className="w-16"></div>
      </header>

      <main className="relative z-10 px-6 pt-4 pb-12">
        <h1 className="font-serif text-[48px] leading-tight text-on-surface font-thin tracking-tight mb-8">Your <br/>Collection</h1>

        <div className="flex flex-col gap-10 border-t border-outline-variant/30 pt-8">
          {/* Item 1 */}
          <div className="group flex flex-row gap-4 relative">
            <div className="w-32 h-40 flex-shrink-0 bg-surface-container relative overflow-hidden rounded-sm border border-primary/10 shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
              <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_KoMuxiLwYS5WhSwmIQ3zEoAS4YcsyOG5BuE6wzBWg3pO7y3UbLASxP9r4ysWmRg_HcjCtFcfbabnEDgsajEvel_UluVAZRyMfvfGf0ZH4LcsR786le77IPLcLRyhSMHAbahfam775zzQPBRRst0ed_Bhs4Bq0ESUCbt69M4F4ypmzf1udbPwA9mGep4qmAS2WwAxeh89u7yVdZ2B7MGhsVfjWZO0VmoSR7sS_F3HPXynkYjoqwA1Bg85a3WJN8s71CKtbkfqLlY" alt="Product Image" fill className="object-cover opacity-90 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            
            <div className="flex flex-col justify-between flex-grow">
              <div className="relative pr-6">
                <p className="font-sans text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest">Atelier Nørgaard</p>
                <h3 className="font-serif text-[20px] leading-tight text-on-surface mb-1">Obsidian Vessel No. 4</h3>
                <p className="font-sans text-[12px] text-outline">Matte Black / Brushed Gold</p>
                
                <button className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center text-error opacity-70">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-end justify-between mt-2">
                <div className="font-sans text-[18px] text-primary tracking-wide">$1,250</div>
                <div className="flex items-center border border-outline-variant/50 rounded-full bg-surface-container-low/50">
                  <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-sans text-[12px] font-semibold w-4 text-center text-on-surface">1</span>
                  <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="group flex flex-row gap-4 relative border-t border-outline-variant/20 pt-8">
            <div className="w-32 h-40 flex-shrink-0 bg-surface-container relative overflow-hidden rounded-sm border border-primary/10 shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
              <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_6PQZZSJGvz-iRYbcaqKFz8tF2a3AulcbLfWkMFwZravZKMHoaVOAcVHjO9SD13rZMtuTb3vQcsahJoy_7_lOOykv2DVZQjt1PjX0DAp9RkKVaRlLIimRqtFAX2QL0_Gn4c9sf7CvT4CdY70Sm0snSaSOHA3rxm8HkjI7RgQysoLYL871eeaawH8EOoMExGs90MtVFdQnWsKftwHHyXuAvpM0uxnvPx3LTrkM034VK7OnG075dtWaXbpnKG8zT7A9o67PZWXmjOc" alt="Product Image" fill className="object-cover opacity-90 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            
            <div className="flex flex-col justify-between flex-grow">
              <div className="relative pr-6">
                <p className="font-sans text-[10px] text-on-surface-variant mb-1 uppercase tracking-widest">Kaelen Studio</p>
                <h3 className="font-serif text-[20px] leading-tight text-on-surface mb-1">Structural Luminaire</h3>
                <p className="font-sans text-[12px] text-outline">Smoked Titanium</p>
              </div>
              <div className="flex items-end justify-between mt-2">
                <div className="font-sans text-[18px] text-primary tracking-wide">$3,800</div>
                <div className="flex items-center border border-outline-variant/50 rounded-full bg-surface-container-low/50">
                  <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-sans text-[12px] font-semibold w-4 text-center text-on-surface">1</span>
                  <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-outline-variant/20 pt-8 pb-10 mt-4">
            <h2 className="font-sans text-[12px] font-semibold text-on-surface mb-6 tracking-[0.2em] uppercase border-b border-outline-variant/30 pb-4">Summary</h2>
            <div className="flex flex-col gap-4 font-sans text-[14px] text-on-surface-variant">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="text-on-surface">$5,050</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className="text-on-surface">Included</span>
              </div>
            </div>
            
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent my-6"></div>
            
            <div className="flex justify-between items-end mb-8">
              <span className="font-sans text-[12px] font-semibold text-on-surface-variant uppercase">Total</span>
              <span className="font-serif text-[36px] text-primary leading-none">$5,050</span>
            </div>
            
            <button className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-inverse-primary to-primary text-on-primary-container font-sans text-[12px] font-semibold uppercase tracking-widest shadow-lg">
              <Lock className="w-4 h-4 fill-current" />
              <span>Pay Securely</span>
            </button>
            <p className="font-sans text-[9px] text-center text-outline uppercase tracking-[0.2em] mt-4">256-bit encrypted transaction</p>
          </div>
        </div>
      </main>
    </div>
  );
}
