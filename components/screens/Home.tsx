'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const { navigate } = useNavigation();

  return (
    <div className="pb-32 px-6 flex flex-col gap-12 w-full pt-4">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex flex-col items-center rounded-xl overflow-hidden group cursor-pointer" onClick={() => navigate('product_detail')}>
        <div className="absolute inset-0 bg-surface-container/20 backdrop-blur-[20px] border border-primary-container/15 z-0"></div>
        <div className="absolute inset-4 bg-black/40 rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.5),0_20px_40px_rgba(0,0,0,0.8),0_50px_100px_rgba(0,0,0,1.0)] z-0 mix-blend-multiply"></div>
        
        <div className="relative z-10 w-full flex flex-col items-center h-full p-8 px-4">
          <div className="w-full flex justify-center items-center h-[300px] relative mt-2">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv1gyLkafotbUZx_WUjn_3OA5BjLvwgaBBMVCyOPUYzpkFXEcNv9CMTGQI5Pmar0vBrIBDAvTI2UFE6jUMeazS-ln6mMWtTlLVaFYeDA01QKrkYgju-9shREA2cmmXQ6kucduRi8US_tcr38dJk_oY-PVC7WSBP1OEEvfdD-WY-RE5OWDWTWNJ5mM50YPfe0a_pAdV6N65Pm3xH6POXh2rFT0WJXBIVOKt-ma1kPy3lmWfIZ0syY-8IBEPzhtvqBlYo5xZs-foP1A" 
              alt="Vortex" 
              fill 
              unoptimized
              className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-transform duration-1000 group-hover:scale-105" 
            />
          </div>
          
          <div className="flex flex-col items-start w-full gap-4 mt-auto">
            <span className="font-sans text-[10px] text-primary-container uppercase tracking-widest font-bold">Atelier Collection</span>
            <h1 className="font-serif text-[42px] text-on-background leading-none">VORTEX</h1>
            <p className="font-sans text-[14px] text-on-surface-variant max-w-md mt-2">
              Forged from elemental titanium and dusted with pure iridium. A structural masterpiece that defines modern brutalist elegance.
            </p>
            <div className="font-serif text-[28px] text-primary mt-2">
              $4,200
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); navigate('cart'); }}
              className="mt-6 w-full py-4 border border-primary-container text-primary-container font-sans text-[12px] font-semibold uppercase tracking-widest hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-3"
            >
              <span>Add to Vault</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="w-full overflow-hidden relative -mx-6 px-6">
        <div className="flex overflow-x-auto gap-3 pb-4 snap-x hide-scrollbar items-center">
          <button className="snap-start flex-none px-6 py-2.5 bg-surface-container/50 backdrop-blur-md border border-primary-container/30 rounded-full font-sans text-[12px] font-semibold text-primary uppercase whitespace-nowrap">
            All Artifacts
          </button>
          {['Rings', 'Bracelets', 'Timepieces', 'Necklaces'].map(cat => (
            <button key={cat} className="snap-start flex-none px-6 py-2.5 bg-surface-container/20 backdrop-blur-md border border-outline-variant/30 rounded-full font-sans text-[12px] font-semibold text-on-surface-variant uppercase whitespace-nowrap hover:border-primary-container/50 hover:text-primary transition-colors">
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="flex flex-col gap-8">
        <article onClick={() => navigate('product_detail')} className="relative group cursor-pointer h-[400px] rounded-xl overflow-hidden bg-surface-container-lowest">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTOP5dsWLWDDFZxgaG-fFIOv3SSu3K3ipO7hYxvGD_rNsSx2TYojricX24iVqm1F2wlpxhMi_mTdA4ugdENtTxv7zmL5PgZcTcfPuwZQNHijAq516B9IEH7NxboQdMzM9nDJ_uq-YWJf9SIqdlgDsMNYTetMu7xNLB_YpGi3HGxywjXGkGsNQk63Nhr5IA_ZffbDwU6ckX3zkPE9si36XZSNwGUmOvMv_mbN0QKD_YwXvgsdUotMME8TKjMRl-3BQnn4RlU1Oar8E" 
            alt="Chronos" 
            fill 
            unoptimized
            className="object-cover object-center opacity-80 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" 
          />
          <div className="absolute bottom-4 left-4 right-4 p-5 bg-surface-container/30 backdrop-blur-[20px] border border-primary-container/20 rounded-lg flex justify-between items-end">
            <div>
              <h3 className="font-serif text-[24px] text-on-background">CHRONOS</h3>
              <p className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase mt-1">Horology</p>
            </div>
            <span className="font-sans text-[16px] text-primary">$12,500</span>
          </div>
        </article>

        <article className="relative group cursor-pointer h-[500px] rounded-xl overflow-hidden bg-surface-container-lowest shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN_4zWLMCYFv8tTKohB_qnsg-FCdr22VnB7pGT8xLz3-CtimmW7oqh4tXxiTpgFXSHovu_7-O83C_wktxfwMJY8Jn8X5CwFAo6TGOGtD1MuD8bY1GEHRg-A-ix876h9WheZxqtaI5snY26ManMKe5bTufZB391CTYvbvuepNsGyiWMqG22cwBTSU6KGYY2wl0SZVteiJ55qpjcA_fS5cr3Ct6T_Bk5fADN_ZQeewTBnhaxwjHmFKZM5ua7nrCLiXG_5SH-VMBB7lc" 
            alt="Eclipse" 
            fill 
            unoptimized
            className="object-cover object-center opacity-80 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" 
          />
          <div className="absolute bottom-4 left-4 right-4 p-5 bg-surface-container/30 backdrop-blur-[20px] border border-primary-container/20 rounded-lg flex justify-between items-end">
            <div>
              <h3 className="font-serif text-[24px] text-on-background">ECLIPSE</h3>
              <p className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase mt-1">Necklace</p>
            </div>
            <span className="font-sans text-[16px] text-primary">$3,800</span>
          </div>
        </article>

        <article className="relative group cursor-pointer h-[400px] rounded-xl overflow-hidden bg-surface-container-lowest">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtKKcT-lNOEfqvHCnidhmwDNQLnvuANMLYXFskgumiIPCBZL0Z_94-CgLpxqI-_wz7RojjG5z8NGC6B1tjfHUv4WhI3Qyv-cEgcSHOQIljGxCPQqdk5l6esrYlc45PtRXVdgjnBbJFCVw0A7eJmgciF335LHe8WI5piQ48Wbv7iDzvlzRNfLVtI5tOFrIpEx1AYQxW8NOiCVI6Y5gloMfxMtZtnCFXs74QnGLJerVvFIZNO8O7W9s-sdg1Goa4NyauPKGdAytzYAA" 
            alt="Fracture" 
            fill 
            unoptimized
            className="object-cover object-center opacity-80 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-100" 
          />
          <div className="absolute bottom-4 left-4 right-4 p-5 bg-surface-container/30 backdrop-blur-[20px] border border-primary-container/20 rounded-lg flex justify-between items-end">
            <div>
              <h3 className="font-serif text-[24px] text-on-background">FRACTURE</h3>
              <p className="font-sans text-[10px] font-semibold text-on-surface-variant uppercase mt-1">Ring</p>
            </div>
            <span className="font-sans text-[16px] text-primary">$1,900</span>
          </div>
        </article>
      </section>
    </div>
  );
}
