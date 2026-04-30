'use client';
import { useNavigation } from '@/lib/NavigationContext';
import { Diamond } from 'lucide-react';
import Image from 'next/image';

export default function Atelier() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full min-h-full bg-background relative flex flex-col pb-32">
      <div className="gold-dust-overlay"></div>

      <section className="h-[60vh] relative w-full group">
        <div className="absolute inset-0 bg-primary/5 blur-3xl scale-75 opacity-50 z-0"></div>
        <Image 
          unoptimized
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP3FrwttERKNwitIzslAw1iy_jAADYpdw7XVSQkGD5pjyjIPOIVJi8I-nl77a3UpJ7dk2C4fO9JTpHZGYD1u28CMl0no3PaHFP-8ADQv1-7Lqd-pIzB8KDj5h8UQkm4B1foviB9jpJpUC69h7jdHjCskL4RGH4kdz93QGD_sUxQIRD2-ZBYTViEsiToIG0J6dJHC5bOme2-rGgkrhCWvY9FsUnw5flH8ah7rppP3wSQOP2YWiLqfV4jYSUInF0NdMV5vMyuXdKBuU"
          alt="Patek Philippe"
          fill
          className="object-cover shadow-[0_50px_100px_rgba(0,0,0,1.0)] relative z-10 brightness-90 contrast-125 block"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent z-10 pointer-events-none"></div>
      </section>

      <section className="flex flex-col justify-center px-6 pt-8 z-20">
        <span className="font-sans text-[10px] font-semibold text-primary tracking-[0.2em] mb-4 uppercase">The Atelier</span>
        <h1 className="font-serif text-[48px] leading-none text-on-surface mb-2 tracking-tight">PATEK<br/>PHILIPPE</h1>
        <h2 className="font-serif text-[20px] text-on-surface-variant mb-8 italic opacity-80">Grand Complications Ref. 6300G-010</h2>
        
        <div className="w-12 h-px bg-primary/40 mb-8"></div>
        
        <p className="font-sans text-[14px] text-on-surface-variant/80 mb-8 leading-relaxed">
          A masterpiece of horological architecture. Forged in white gold, this artifact houses twenty complications within a reversible case, defying the boundaries of mechanical possibility. Treated not as an accessory, but as a monument to human precision.
        </p>

        <div className="flex flex-col gap-6 mt-2">
          <span className="font-sans text-[18px] font-semibold text-primary tracking-[0.1em]">
            $250,000
          </span>
          <button className="px-6 py-4 border border-primary text-primary font-sans text-[10px] font-semibold uppercase tracking-[0.2em] relative overflow-hidden transition-all text-center">
            Request Bespoke
          </button>
        </div>
      </section>

      <section className="mt-16 px-6 flex flex-col gap-8 relative z-20">
        
        {/* Specs */}
        <article className="bg-surface/40 backdrop-blur-[20px] border border-primary/20 p-8 shadow-[0_20px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-4 right-4 opacity-10">
            <Diamond className="w-12 h-12 text-primary" strokeWidth={1} />
          </div>
          <h3 className="font-serif text-[32px] text-on-surface mb-8">Specifications</h3>
          
          <dl className="flex flex-col gap-6 font-sans text-[12px] text-on-surface-variant/80">
            <div className="flex flex-col border-b border-primary/10 pb-3">
              <dt className="font-semibold uppercase tracking-widest text-primary/80 mb-1">Movement</dt>
              <dd className="text-on-surface">Caliber 300 GS AL 36-750 QIS FUS IRM</dd>
            </div>
            <div className="flex flex-col border-b border-primary/10 pb-3">
              <dt className="font-semibold uppercase tracking-widest text-primary/80 mb-1">Material</dt>
              <dd className="text-on-surface">18K White Gold</dd>
            </div>
            <div className="flex flex-col border-b border-primary/10 pb-3">
              <dt className="font-semibold uppercase tracking-widest text-primary/80 mb-1">Complications</dt>
              <dd className="text-on-surface">20 distinct functions</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-semibold uppercase tracking-widest text-primary/80 mb-1">Dial</dt>
              <dd className="text-on-surface">Ebony black opaline</dd>
            </div>
          </dl>
        </article>

        {/* Heritage */}
        <article className="bg-surface/40 backdrop-blur-[20px] border border-primary/20 p-8 shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
          <h3 className="font-serif text-[32px] text-on-surface mb-6">Heritage</h3>
          <p className="font-sans text-[14px] text-on-surface-variant/80 leading-relaxed mb-4">
            Originating from the inner sanctums of Geneva, the Grandmaster Chime is the most complicated Patek Philippe wristwatch ever created. Its development demanded over 100,000 hours of development, production, and assembly.
          </p>
          <p className="font-sans text-[14px] text-on-surface-variant/80 leading-relaxed">
            The reversing mechanism alone is a structural marvel, allowing the case to rotate flawlessly, revealing two distinct faces of horological supremacy. It is not merely acquired; it is entrusted.
          </p>
        </article>

      </section>
    </div>
  );
}
