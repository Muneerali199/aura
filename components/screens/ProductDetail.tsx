'use client';
import React, { useState } from 'react';
import { useNavigation } from '@/lib/NavigationContext';
import { ChevronLeft, Box, Heart, Star, StarHalf, X } from 'lucide-react';
import Image from 'next/image';

export default function ProductDetail() {
  const { navigate, goBack } = useNavigation();
  const [is3DMode, setIs3DMode] = useState(false);

  return (
    <div className="w-full min-h-full bg-background relative flex flex-col pb-6">
      <div className="fixed inset-0 gold-dust-overlay z-0"></div>
      
      {/* Top Navigation Ghost Header */}
      <header className="absolute top-0 left-0 right-0 z-40 bg-transparent flex justify-between items-center w-full px-6 py-8">
        <button onClick={goBack} className="text-white/70 hover:text-primary transition-colors duration-500">
          <ChevronLeft className="w-8 h-8" />
        </button>
      </header>

      {/* Top 60% Image Area */}
      <section className="h-[55dvh] w-full relative bg-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]"></div>
        <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>
        
        <div className="w-[80%] h-[80%] relative z-20 transition-all duration-700">
          {is3DMode ? (
            React.createElement('model-viewer', {
              src: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/AntiqueCamera/glTF/AntiqueCamera.gltf",
              alt: "3D Product Model",
              ar: true,
              'ar-modes': "webxr scene-viewer quick-look",
              'camera-controls': true,
              'auto-rotate': true,
              'shadow-intensity': "1",
              'environment-image': "neutral",
              class: "w-full h-full outline-none bg-transparent"
            },
              React.createElement('button', {
                slot: "ar-button",
                className: "absolute bottom-0 flex left-1/2 -translate-x-1/2 z-40 bg-primary text-black font-sans text-[10px] items-center gap-2 font-semibold tracking-widest uppercase px-5 py-3 rounded-full shadow-[0_10px_30px_rgba(201,168,76,0.3)]",
              },
                React.createElement(Box, { className: "w-4 h-4" }),
                "Launch AR"
              )
            )
          ) : (
            <Image 
              unoptimized
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyUiDJevLaz6JDXu64Cs1NklCUhQwlwNZoGlkW-1DEBW_JMcSPGByzvD-VkRXY-KysJ2rw41LJIeAnkikNky1UPNd2QpXPavAuffgm8ELt_OWlHQliRN0rwoGKEnVyBYh5AUWp2ApMS9141Mfzqht_xIg6dacXDrFXZ-EBNR6QJ2uZ6M8FHWjvixEg7yxmUEYMA_NSQ3snE-H96JOjAVsL0IrgoTqCW5cfB0qpbEoenlYls4Ej5-VUDYS7vQcoMsNpTBP1n8Gqy5I" 
              alt="The Obsidian Timepiece" 
              fill
              className="object-contain drop-shadow-[0_50px_100px_rgba(0,0,0,1)] scale-105" 
            />
          )}
        </div>

        {/* Floating 3D Toggle Button */}
        <button 
          onClick={() => setIs3DMode(!is3DMode)}
          className={`absolute top-24 right-6 z-30 flex items-center gap-2 backdrop-blur-md border px-3 py-2 rounded-full transition-all duration-300 ${is3DMode ? 'bg-primary border-primary text-black' : 'bg-surface-container/50 border-primary-container/20'}`}
        >
          {is3DMode ? (
            <>
              <X className="w-4 h-4" />
              <span className="font-sans text-[10px] font-semibold text-black">CLOSE 3D</span>
            </>
          ) : (
            <>
              <Box className="w-4 h-4 text-primary-container" />
              <span className="font-sans text-[10px] font-semibold text-on-surface">3D VIEW</span>
            </>
          )}
        </button>
      </section>

      {/* Bottom 40% Panel */}
      <section className="flex-1 bg-surface-container-low/90 backdrop-blur-2xl flex flex-col relative z-20 px-6 pt-6 pb-24">
        <div className="space-y-4">
          <h2 className="font-sans text-[12px] font-semibold text-primary-container tracking-widest uppercase">MAISON AURA</h2>
          <h1 className="font-serif text-[42px] text-on-surface leading-tight">The Obsidian <br/>Timepiece</h1>
          
          <div className="flex items-center gap-3 pt-1">
            <div className="flex text-primary-container">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <StarHalf className="w-4 h-4 fill-current" />
            </div>
            <span className="font-sans text-[14px] text-on-surface-variant">(12 REVIEWS)</span>
          </div>
        </div>

        <div className="flex items-baseline gap-4 border-y border-outline-variant/30 py-5 my-6">
          <span className="font-serif text-[32px] text-primary-container">$4,250</span>
          <span className="font-sans text-[16px] text-on-surface-variant line-through">$5,000</span>
        </div>

        <p className="font-sans text-[14px] text-on-surface-variant leading-relaxed">
          Forged in the heart of our Swiss atelier, the Obsidian merges raw, architectural aesthetics with microscopic horological precision. The casing is a seamless block of brushed ceramic, enveloping a skeletonized movement that catches the light like gold dust in deep space.
        </p>
      </section>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-surface-container-highest to-transparent z-40 pb-10">
        <div className="flex gap-4">
          <button className="w-14 h-14 shrink-0 flex items-center justify-center border border-outline-variant rounded-full text-on-surface bg-surface-container/80 backdrop-blur-md">
            <Heart className="w-6 h-6" />
          </button>
          <button onClick={() => navigate('cart')} className="flex-1 h-14 bg-gradient-to-r from-primary-container to-primary text-on-primary-container font-sans text-[12px] font-semibold uppercase tracking-widest shadow-[0_0_30px_rgba(201,168,76,0.3)]">
            ADD TO COLLECTION
          </button>
        </div>
      </div>
    </div>
  );
}
