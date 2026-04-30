'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { X, Lock, Shield, Plus, Minus } from 'lucide-react';
import Image from 'next/image';

export default function Vault() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full min-h-full pb-32 pt-8 px-6 flex flex-col relative">
      <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-transparent via-primary-container/30 to-transparent -z-10"></div>
      
      {/* Page Header */}
      <div className="mb-12">
        <p className="font-sans text-[10px] font-semibold text-primary-container mb-3 uppercase tracking-widest">SECURE COLLECTION</p>
        <h1 className="font-serif text-[52px] text-on-surface mb-6 leading-none tracking-tight">The <br/>Vault</h1>
        <p className="font-sans text-[16px] text-on-surface-variant max-w-xl leading-relaxed">
            Your curated selection of exquisite artifacts. Review your acquisitions with absolute privacy and precision.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {/* Vault Item 1 */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary-container/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"></div>
          <div className="relative backdrop-blur-[20px] bg-surface/60 border border-primary-container/20 flex flex-col overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] gold-dust">
            <div className="w-full h-48 relative bg-surface-container-lowest">
              <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuAllbir_4_KGy2AdLcpJJnhCtl9OT-DpDXKPrcLVC3JSGJQZB-TIEvek97C1VuFLi7NYbcxDERiu_a0OzKIMMRFDCgVRWHG0LvSwVyhS4kmy80ZhpKpW3p9wL3KK3IKkNWL2zknRkrzF67e6amWer6mbxaG3ILZCjvyr7_9WTYGQLvLEmJXC0STYKUmbCL5FzKCUAPXECnNZNtUbWe1bFnGw95M0Q1xEaeZbwXdHlP3mbJxDU1jyAphhCDdowW4GlxoRFrlZytSUoM" alt="Aether Chronograph" fill className="object-cover opacity-80 mix-blend-luminosity scale-100 hover:scale-105 transition-all duration-700" />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-[28px] text-on-surface leading-tight">Aether <br/>Chronograph</h3>
                  <button className="text-on-surface-variant hover:text-primary-container">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="font-sans text-[10px] font-semibold text-primary-container mb-4 uppercase tracking-widest">REF. 084-A</p>
                <p className="font-sans text-[14px] text-on-surface-variant">
                  Titanium alloy casing with exposed tourbillon. Hand-calibrated precision mechanics.
                </p>
              </div>
              <div className="mt-8 flex items-end justify-between border-t border-primary-container/20 pt-6">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">QTY</span>
                  <div className="flex items-center gap-3">
                    <button><Minus className="w-3 h-3 text-on-surface-variant" /></button>
                    <span className="font-sans text-[16px] text-on-surface">1</span>
                    <button><Plus className="w-3 h-3 text-on-surface-variant" /></button>
                  </div>
                </div>
                <span className="font-serif text-[32px] text-on-surface tracking-tight">$42,500</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vault Item 2 */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary-container/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"></div>
          <div className="relative backdrop-blur-[20px] bg-surface/60 border border-primary-container/20 flex flex-col overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] gold-dust">
            <div className="w-full h-48 relative bg-surface-container-lowest">
              <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrBXzdmbC1GXaLFwrZSfFIsOYqayF3rQzXyDKx0ysxABjktMrrl6STYVV9pZxr0nU80xvPg10SBalC9ordRnVWvs_AM2YZJ7xjL1SNm6nkOBg5q0-e6yzotCIYzFNULwywhR0c25R5VoKEJcT-QywHIxmEl5XreKgJbgLDyxgApwXrzitRgxzG85eRue6i4RBDLC0mo-zAm_Qhx26V0LkdFHUAdGWvJTYn6Qn16WQy4qnL55c9FOYzN48ohtGwVjoHooab-iFUVmM" alt="Obsidian Cuff" fill className="object-cover opacity-80 mix-blend-luminosity scale-100 hover:scale-105 transition-all duration-700" />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-[28px] text-on-surface leading-tight">Obsidian Cuff</h3>
                  <button className="text-on-surface-variant hover:text-primary-container">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="font-sans text-[10px] font-semibold text-primary-container mb-4 uppercase tracking-widest">EDITION OF 50</p>
                <p className="font-sans text-[14px] text-on-surface-variant">
                  Forged 18k liquid gold interlaced with rare meteorite fragments.
                </p>
              </div>
              <div className="mt-8 flex items-end justify-between border-t border-primary-container/20 pt-6">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest">QTY</span>
                  <div className="flex items-center gap-3">
                    <button><Minus className="w-3 h-3 text-on-surface-variant" /></button>
                    <span className="font-sans text-[16px] text-on-surface">1</span>
                    <button><Plus className="w-3 h-3 text-on-surface-variant" /></button>
                  </div>
                </div>
                <span className="font-serif text-[32px] text-on-surface tracking-tight">$18,200</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-16 mb-8 pt-8 border-t border-primary-container/20">
        <h2 className="font-serif text-[32px] text-on-surface mb-8">Acquisition Summary</h2>
        <div className="space-y-4 mb-8 font-sans text-[16px]">
          <div className="flex justify-between text-on-surface-variant">
            <span>Subtotal</span>
            <span>$60,700</span>
          </div>
          <div className="flex justify-between text-on-surface-variant">
            <span>Concierge Delivery</span>
            <span>Complimentary</span>
          </div>
          <div className="flex justify-between text-on-surface-variant pb-6 border-b border-primary-container/20">
            <span>Taxes & Duties</span>
            <span>Calculated at next step</span>
          </div>
          <div className="flex justify-between items-end pt-2">
            <span className="font-sans text-[12px] font-semibold text-primary-container tracking-widest uppercase">TOTAL</span>
            <span className="font-serif text-[42px] text-on-surface tracking-tight leading-none">$60,700</span>
          </div>
        </div>
        
        <button className="w-full py-5 border border-primary-container text-on-surface font-sans text-[12px] font-semibold uppercase tracking-widest flex items-center justify-center gap-3 bg-primary-container/5 relative overflow-hidden shadow-lg mt-8">
          <Lock className="w-4 h-4" />
          <span>Initiate Secure Transfer</span>
        </button>
        
        <div className="mt-6 flex items-center justify-center gap-3 text-on-surface-variant opacity-60">
          <Shield className="w-4 h-4" />
          <span className="font-sans text-[10px] font-semibold tracking-widest uppercase">Encrypted Transaction</span>
        </div>
      </div>
    </div>
  );
}
