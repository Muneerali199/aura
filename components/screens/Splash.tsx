'use client';
import { useState, useEffect } from 'react';
import { useNavigation } from '@/lib/NavigationContext';
import { ArrowRight, ShieldCheck, Gem, ConciergeBell } from 'lucide-react';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    title: "Aura",
    subtitle: "Where luxury finds you",
    description: "Enter a world of unparalleled craftsmanship and exclusive artifacts reserved for the discerning few.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdLnPQyXnlaqBN8RgVIEayMNRNJdkc4a44HTl1rQ5xjbTU2THU-MqSLpL-G3-cXxKzK8zB6AbAoHl_xhZ81O1IEG57pEEXlouOLp4d7E8r15t31NWWdpHgRv4chtuFidOqmm5u1Z5uPHeCPkz_UvO5BrTpA260I_piiOK3P4BClAcpnrDZFpRG64dHHAHVbhwIMTHtwV3Jx5hyqmXZyw2bHaffYh7Ldv9eL7W4b2op9f4EXaNchwop8LrSiGPX4Nod13jI6gwxMh8",
    icon: <Gem className="w-8 h-8 text-primary mb-4" strokeWidth={1} />
  },
  {
    id: 2,
    title: "Curated",
    subtitle: "A global collection",
    description: "Discover limited-edition pieces from the world's most secretive ateliers.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqVf5NHT-Zz2Hh-Z2oA7gM-g8Z_e4pS4L_QZfD-N0-P_dO7qQ0jQ-f3b_R-iH0lD51e-V5i_A9tZ79N155V1dC1yTq8m-m_iI18-W_M7c2G-2A2-R-B_e4_H_Y5pW0P-_n7o-_J0_k1kR5N-_2g-_L_e-Q3wXW_XgNqV59tV4m-_-_t_-wY-_G1mR-_7wP_c-_1rV_Zt_V0_3w-B_9iZ-_B6tX1kK-_",
    icon: <GlobeIcon />
  },
  {
    id: 3,
    title: "Secure",
    subtitle: "Impeccable privacy",
    description: "Anonymous acquisition and military-grade vaults, managed by your personal concierge.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_6PQZZSJGvz-iRYbcaqKFz8tF2a3AulcbLfWkMFwZravZKMHoaVOAcVHjO9SD13rZMtuTb3vQcsahJoy_7_lOOykv2DVZQjt1PjX0DAp9RkKVaRlLIimRqtFAX2QL0_Gn4c9sf7CvT4CdY70Sm0snSaSOHA3rxm8HkjI7RgQysoLYL871eeaawH8EOoMExGs90MtVFdQnWsKftwHHyXuAvpM0uxnvPx3LTrkM034VK7OnG075dtWaXbpnKG8zT7A9o67PZWXmjOc",
    icon: <ShieldCheck className="w-8 h-8 text-primary mb-4" strokeWidth={1} />
  }
];

function GlobeIcon() {
  return (
    <svg className="w-8 h-8 text-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21.128 12A10.01 10.01 0 0012 2.054M21.128 12A10.01 10.01 0 0112 21.946M3.055 11A10.01 10.01 0 0112 2.054" />
    </svg>
  );
}

export default function Splash() {
  const { navigate } = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="w-full h-full bg-black overflow-hidden flex flex-col relative w-full h-[100dvh]">
      {/* Background Layer */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-50' : 'opacity-0'}`}
        >
          <Image 
            unoptimized
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover object-center mix-blend-luminosity brightness-75 contrast-125 scale-105"
          />
        </div>
      ))}
      
      {/* Elegant Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/60 to-black/20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      {/* Main Content Areas */}
      <div className="relative z-10 flex flex-col h-full w-full max-w-lg mx-auto">
        <div className="w-full pt-16 pb-4 flex justify-center">
           <span className="font-serif text-[24px] text-primary tracking-[0.2em] uppercase italic opacity-80">Aura</span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center relative overflow-hidden">
           {slides.map((slide, index) => (
             <div 
               key={slide.id}
               className={`absolute inset-0 flex flex-col items-center justify-center px-8 transition-all duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
             >
               {slide.icon}
               <h1 className="font-serif text-[48px] md:text-[56px] leading-[1.1] text-white tracking-tight relative mb-4">
                 {slide.title}
               </h1>
               <h2 className="font-sans text-[12px] font-semibold text-primary uppercase tracking-[0.2em] mb-6 shadow-black drop-shadow-md">
                 {slide.subtitle}
               </h2>
               <p className="font-sans text-[15px] font-light text-white/80 leading-relaxed max-w-[300px]">
                 {slide.description}
               </p>
             </div>
           ))}
        </div>

        {/* Bottom Section */}
        <div className="w-full flex flex-col items-center pb-12 px-6 pt-4">
          
          {/* Pagination Indicators */}
          <div className="flex gap-3 mb-10">
            {slides.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-primary w-6' : 'bg-white/30'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Action Button */}
          <button 
            onClick={() => navigate('home')}
            className="w-full h-[60px] relative group overflow-hidden border border-primary bg-primary/10 backdrop-blur-md flex items-center justify-center rounded-sm"
          >
            <div className="absolute inset-0 bg-primary translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative flex items-center gap-4 text-white group-hover:text-black transition-colors duration-500">
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.2em]">Begin Experience</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" />
            </div>
          </button>
          
          <div className="mt-6 flex items-center gap-2 text-white/40">
             <ShieldCheck className="w-4 h-4" />
             <span className="font-sans text-[10px] uppercase tracking-widest text-center">Encrypted & Secure Ecosystem</span>
          </div>
        </div>
      </div>
    </main>
  );
}
