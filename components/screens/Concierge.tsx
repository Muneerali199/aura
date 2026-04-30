'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { Calendar, ArrowRight, PenTool, Globe, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export default function Concierge() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full min-h-full pb-32 pt-8 px-6 flex flex-col relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary-container/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-on-secondary/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <section className="mb-12 relative z-10">
        <p className="font-sans text-[10px] font-semibold text-primary uppercase mb-4 tracking-widest border-l border-primary pl-4 opacity-80">Personal Client Portal</p>
        <h1 className="font-serif text-[48px] text-on-surface mb-6 leading-tight">Welcome,<br/><span className="text-white/90">Eleanor Vance</span>.</h1>
        <p className="font-sans text-[16px] text-on-surface-variant leading-relaxed">
          Your bespoke experience awaits. Manage your private collection, arrange discreet consultations, and explore the global concierge services reserved exclusively for our distinguished clientele.
        </p>
      </section>

      <section className="flex flex-col gap-6 relative z-10">
        
        {/* Private Appointments */}
        <div className="bg-surface/60 backdrop-blur-[20px] p-8 border border-primary-container/20 flex flex-col group cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.8)] relative overflow-hidden min-h-[320px]">
          <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiGwnHyiv2kO6bJ1nGX_Ic5g9dQucKVuNCeYJwYKk08TJsIlzVpKW9m-RHu1T5rKq3dI3OA5CnknKqu3yp5hkNtkGPSfD4ruSikV6osMLH6FpVlT9J5CS5jcnToVg02GwOS7FtsCSo4W7wPjjxQt8rKWVpaCfY-xnt4Qnur-pvh8guH4YE0Ds-ddQAaQEmBH6ePPTb1Ska_hqGwXibcozGmar5aBXGDX3aQ0qkh6t1Wf_aUeaClN7taUy74IseYRB_uHPtb6FIZxI" alt="Appointment" fill className="object-cover opacity-20 mix-blend-overlay" />
          <div className="relative z-10 flex justify-between items-start">
            <Calendar className="w-8 h-8 text-primary" strokeWidth={1} />
            <ArrowRight className="w-6 h-6 text-white/30" />
          </div>
          <div className="relative z-10 mt-auto pt-8">
            <h3 className="font-serif text-[32px] text-white mb-3">Private<br/>Appointments</h3>
            <p className="font-sans text-[14px] text-on-surface-variant">Schedule a discreet consultation in our flagship atelier or request a private viewing at your residence.</p>
          </div>
        </div>

        {/* Bespoke Orders */}
        <div className="bg-surface/60 backdrop-blur-[20px] p-8 border border-primary-container/20 flex flex-col group cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.8)] min-h-[280px]">
          <div className="flex justify-between items-start">
            <PenTool className="w-8 h-8 text-primary" strokeWidth={1} />
          </div>
          <div className="mt-auto pt-8">
            <h3 className="font-serif text-[28px] text-white mb-2">Bespoke Orders</h3>
            <p className="font-sans text-[14px] text-on-surface-variant mb-6">Track the progress of your custom commissions.</p>
            <button className="w-full border border-primary text-primary font-sans text-[10px] font-semibold uppercase py-3 hover:bg-primary hover:text-black tracking-widest transition-colors">
              View Status
            </button>
          </div>
        </div>

        {/* Global Concierge */}
        <div className="bg-surface/60 backdrop-blur-[20px] pt-8 border border-primary-container/20 flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.8)] relative overflow-hidden group">
          <div className="px-8 pb-8 relative z-10">
            <Globe className="w-8 h-8 text-primary mb-6" strokeWidth={1} />
            <h3 className="font-serif text-[32px] text-white mb-4">Global<br/>Concierge</h3>
            <p className="font-sans text-[14px] text-on-surface-variant mb-8 leading-relaxed">
              Beyond exceptional artifacts. Allow us to curate your travel, secure elite reservations, and provide unparalleled access worldwide.
            </p>
            <button className="border border-primary text-primary font-sans text-[10px] font-semibold uppercase py-3 px-6 hover:bg-primary hover:text-black tracking-widest inline-flex items-center gap-2 transition-colors">
              Initiate Request <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full h-[240px] relative mt-2">
            <Image unoptimized src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh1ZIHN75lLmM5KqNQ8NDjCutD2iHfPRdlz5l3FcXQ3IvhG1Iii8OWtnHvr4LJAQ88le0TFKYTAxv60uWHiO31ytj3fRNC1nmRBjcCUcCOfJoGt2XBcw_aNV_sofwCc37Lv9fPbzPI6TEqG08Bg2MuT72NK_TEDUPaxpRTtO_QxNnG577x7Iro-13Tjyc-QmlfAIiS7M9tacwoTc2lToOIROu52wOSCYflohFahF7fsCXVMw6Gk0E7oiDc8GozNXRpmlPYMGzxq8A" alt="Concierge" fill className="object-cover grayscale-[50%] contrast-125 opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
        </div>

      </section>
    </div>
  );
}
