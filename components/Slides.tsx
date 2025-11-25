
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES, GOV_PARTNERS, REVIEWS } from '../constants';
import { CompanyDetails } from '../types';
import Icon from './Icon';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -40 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

// --- HERO SLIDE ---
interface HeroSlideProps {
  companyDetails: CompanyDetails;
}

export const HeroSlide: React.FC<HeroSlideProps> = ({ companyDetails }) => {
  const nameParts = companyDetails.nameEn.split(' ');
  const mainName = nameParts[0];
  const subName = nameParts.slice(1).join(' ');

  return (
    <div className="h-full w-full flex items-center justify-center relative overflow-hidden bg-[#020205]">
      
      {/* --- COSMIC BACKGROUND LAYERS --- */}
      
      {/* Rotating Light Beams (Conic Gradients) */}
      <motion.div 
         animate={{ rotate: 360 }}
         transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] opacity-10 pointer-events-none"
         style={{ background: 'conic-gradient(from 0deg, transparent 0deg, var(--primary) 20deg, transparent 60deg, transparent 180deg, var(--primary) 200deg, transparent 240deg)' }}
      />
      <motion.div 
         animate={{ rotate: -360 }}
         transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] opacity-5 pointer-events-none mix-blend-screen"
         style={{ background: 'conic-gradient(from 180deg, transparent 0deg, white 10deg, transparent 50deg, transparent 100deg)' }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white shadow-[0_0_10px_white]"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      <div className="z-10 relative flex flex-col items-center justify-center text-center px-4 w-full max-w-7xl mx-auto h-full pb-16">
        
        {/* Welcome Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-12 relative"
        >
          <div className="px-8 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-bold uppercase tracking-[0.3em] text-[var(--primary)] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            Welcome To
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-50"></div>
        </motion.div>

        {/* --- CENTERPIECE: GLASS ORB & GYROSCOPE --- */}
        <div className="relative mb-16 perspective-1000 group">
          
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--primary)] rounded-full blur-[120px] opacity-20 animate-pulse"></div>

          {/* Gyroscopic Rings */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
             <motion.div 
               animate={{ rotateX: 360, rotateY: 180, rotateZ: 45 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 rounded-full border border-[var(--primary)]/30 shadow-[0_0_15px_var(--primary)] opacity-60"
             />
             <motion.div 
               animate={{ rotateX: 180, rotateY: 360, rotateZ: -45 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
               className="absolute inset-4 rounded-full border border-white/20 opacity-40"
             />
             <motion.div 
               animate={{ rotateX: -360, rotateZ: 90 }}
               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
               className="absolute inset-8 rounded-full border border-dashed border-[var(--primary)]/40 opacity-50"
             />

             {/* Central Glass Orb */}
             <motion.div
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.2 }}
               className="relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),rgba(0,0,0,0.8))] backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
             >
                {/* Specular Highlight on Orb */}
                <div className="absolute top-4 left-6 w-12 h-6 bg-white opacity-20 blur-xl rounded-[100%] rotate-[-45deg]"></div>
                
                {/* Logo with 3D Effect */}
                {companyDetails.logo ? (
                  <motion.div
                    className="relative w-3/4 h-3/4 z-10 perspective-500 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <motion.img 
                      animate={{ 
                        rotateY: [-20, 20, -20],
                        rotateX: [10, -10, 10],
                        scale: [1, 1.1, 1],
                        filter: [
                          'drop-shadow(5px 5px 15px rgba(0,0,0,0.5)) brightness(1)',
                          'drop-shadow(-5px 5px 15px rgba(0,0,0,0.5)) brightness(1.2)',
                          'drop-shadow(5px 5px 15px rgba(0,0,0,0.5)) brightness(1)'
                        ]
                      }}
                      transition={{ 
                        duration: 8, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      src={companyDetails.logo} 
                      alt="Logo" 
                      className="w-full h-full object-contain"
                      style={{ transformStyle: 'preserve-3d' }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Icon name="Crown" className="text-[var(--primary)] w-20 h-20 md:w-24 md:h-24 drop-shadow-[0_0_20px_var(--primary)]" />
                  </motion.div>
                )}
             </motion.div>
          </div>
        </div>

        {/* --- GRAND TYPOGRAPHY --- */}
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="relative z-10">
          
          {/* Main Massive Name */}
          <motion.h1 
            variants={fadeInUp}
            className="text-7xl md:text-[9rem] font-black tracking-tighter leading-[0.85] text-white drop-shadow-2xl uppercase relative"
          >
             <span className="relative z-10">{mainName}</span>
             {/* Outline Stroke Effect */}
             <span className="absolute left-1 top-1 text-transparent [-webkit-text-stroke:1px_var(--primary)] opacity-30 z-0 select-none" aria-hidden="true">{mainName}</span>
          </motion.h1>

          {/* Sub Elegant Name */}
          <motion.h2 
             variants={fadeInUp}
             className="text-3xl md:text-5xl font-light text-[var(--primary)] uppercase tracking-[0.2em] mt-2 md:mt-4 drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]"
          >
             {subName}
          </motion.h2>

          {/* Arabic Name with Glow */}
          <motion.div variants={fadeInUp} className="mt-8 relative inline-block">
             <div className="absolute -inset-4 bg-[var(--primary)]/10 blur-xl rounded-full"></div>
             <h3 className="relative text-4xl md:text-6xl font-bold font-arabic text-white drop-shadow-md">
               {companyDetails.nameAr}
             </h3>
          </motion.div>
        
        </motion.div>

        {/* Footer Decorative Elements */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5, duration: 1 }}
           className="absolute bottom-12 left-0 right-0 flex justify-center gap-12 text-[var(--primary)]/40"
        >
           <div className="flex items-center gap-2">
              <Icon name="ShieldCheck" size={18} />
              <span className="text-xs uppercase tracking-widest">Govt Approved</span>
           </div>
           <div className="w-[1px] h-4 bg-white/10"></div>
           <div className="flex items-center gap-2">
              <Icon name="Clock" size={18} />
              <span className="text-xs uppercase tracking-widest">Fast Service</span>
           </div>
        </motion.div>

      </div>
    </div>
  );
};

// --- SERVICE DETAIL SLIDE ---
interface ServiceDetailSlideProps {
  serviceId?: string;
  onPauseChange?: (paused: boolean) => void;
  autoPlayVideo?: boolean;
}

export const ServiceDetailSlide: React.FC<ServiceDetailSlideProps> = ({ serviceId, onPauseChange, autoPlayVideo = true }) => {
  const service = SERVICES.find(s => s.id === serviceId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Gallery Logic
  const images = service?.gallery && service.gallery.length > 0 
    ? service.gallery 
    : (service?.image ? [service?.image] : []);

  useEffect(() => {
    if (images.length <= 1 || isVideoOpen) return;
    
    const timer = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, [images.length, isVideoOpen]);

  // Handle Video State affecting Parent
  useEffect(() => {
    if (onPauseChange) {
      onPauseChange(isVideoOpen);
    }
  }, [isVideoOpen, onPauseChange]);

  if (!service) return null;

  // --- SPECIAL LAYOUT FOR CHILD VISIT VISA ---
  if (serviceId === 'child-visa') {
    return (
      <div className="h-full w-full relative overflow-hidden bg-[#0a0a1a]">
        {/* Playful Background Layer */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="popLayout">
            <motion.img 
              key={currentImageIndex}
              src={images[currentImageIndex]} 
              alt={service.titleEn} 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.3, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-black/50 to-transparent mix-blend-multiply"></div>
          
          {/* Floating Bubbles/Orbs */}
          {[...Array(8)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute rounded-full blur-xl opacity-30 mix-blend-screen"
               style={{
                 background: i % 2 === 0 ? '#fb7185' : '#fcd34d', // Pink & Amber
                 width: Math.random() * 200 + 100 + 'px',
                 height: Math.random() * 200 + 100 + 'px',
                 left: Math.random() * 100 + '%',
                 top: Math.random() * 100 + '%'
               }}
               animate={{ y: -200, x: Math.random() * 100 - 50, opacity: [0, 0.4, 0] }}
               transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: 'linear' }}
             />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-8 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-7xl">
            
            {/* Left: Fun Text */}
            <div className="space-y-6">
               <motion.div 
                 initial={{ scale: 0, rotate: -10 }}
                 animate={{ scale: 1, rotate: 0 }}
                 transition={{ type: 'spring', stiffness: 200 }}
                 className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full text-white font-black uppercase tracking-widest shadow-lg transform -rotate-2"
               >
                 <Icon name="Gift" size={20} className="text-white" />
                 <span>Special Family Offer</span>
               </motion.div>

               <div className="relative">
                 <h2 className="text-7xl md:text-8xl font-black text-white leading-[0.9] drop-shadow-xl">
                   BRING YOUR <br />
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">LITTLE ONES</span>
                 </h2>
                 <motion.div 
                   animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }} 
                   transition={{ duration: 3, repeat: Infinity }}
                   className="absolute -top-12 -right-12 hidden md:block"
                 >
                   <Icon name="Sun" size={80} className="text-yellow-400 fill-yellow-400 opacity-80" />
                 </motion.div>
               </div>

               <h3 className="text-5xl font-arabic font-bold text-pink-300">{service.titleAr}</h3>
               
               <p className="text-xl text-slate-200 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 leading-relaxed shadow-lg">
                 {service.description} Make memories together in the UAE. We handle the paperwork so you can focus on the fun!
               </p>

               {/* Buttons */}
               <div className="flex gap-4 pt-4">
                  {service.videoUrl && (
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setIsVideoOpen(true)}
                      className="flex items-center gap-2 px-8 py-4 bg-white text-purple-900 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-colors"
                    >
                      <Icon name="Play" size={20} className="fill-current" />
                      Watch Intro
                    </motion.button>
                  )}
                  <div className="flex items-center gap-2 px-8 py-4 bg-purple-600/30 border border-purple-400/30 rounded-full text-white font-bold backdrop-blur-sm">
                    <Icon name="Smile" size={20} />
                    <span>Fast Approval</span>
                  </div>
               </div>
            </div>

            {/* Right: Feature Card */}
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-[3rem] blur-xl opacity-40 animate-pulse"></div>
               <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-[3rem] p-10 shadow-2xl overflow-hidden">
                  
                  {/* Decorative Header */}
                  <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                     <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg text-white">
                        <Icon name="Baby" size={40} />
                     </div>
                     <div className="text-right">
                       <div className="text-sm text-pink-300 font-bold uppercase tracking-wider">Discounted Rates</div>
                       <div className="text-3xl font-black text-white">Limited Time</div>
                     </div>
                  </div>

                  <ul className="space-y-4">
                    {service.features?.map((feature, i) => (
                      <motion.li 
                        key={i}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        className="flex items-center gap-4 bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors"
                      >
                         <Icon name="Heart" size={20} className="text-pink-400 fill-pink-400" />
                         <span className="text-lg font-medium text-white">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-slate-400">Requirements: Passport & Photo only</p>
                  </div>
               </div>
            </motion.div>

          </div>
        </div>

        {/* Video Player (Shared) */}
        <AnimatePresence>
          {isVideoOpen && service.videoUrl && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-center justify-center p-8"
            >
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Icon name="X" size={32} />
              </button>
              <div className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative">
                <video 
                  src={service.videoUrl} 
                  controls 
                  autoPlay={autoPlayVideo}
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // --- STANDARD LAYOUT FOR OTHER SERVICES ---
  return (
    <div className="h-full w-full relative overflow-hidden">
      {/* Cinematic Background Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={currentImageIndex}
            src={images[currentImageIndex]} 
            alt={service.titleEn} 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
          />
        </AnimatePresence>
        
        {/* Overlays for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        {/* Gallery Indicator Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-8 right-12 flex gap-2 z-20">
            {images.map((_, idx) => (
              <motion.div 
                key={idx}
                animate={{ 
                  scale: idx === currentImageIndex ? 1.2 : 1,
                  opacity: idx === currentImageIndex ? 1 : 0.3,
                  backgroundColor: idx === currentImageIndex ? 'var(--primary)' : '#ffffff'
                }}
                className="w-2 h-2 rounded-full shadow-lg"
              />
            ))}
          </div>
        )}
      </div>

      {/* Content Layout */}
      <div className="relative z-10 h-full flex flex-col justify-center px-12 md:px-24 max-w-8xl mx-auto">
        
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div className="flex items-center gap-4">
              {/* Animated Icon Container */}
              <motion.div 
                initial={{ rotate: -90, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative"
              >
                <motion.div
                   animate={{
                     y: [0, -12, 0], // Enhanced floating Effect
                     boxShadow: [
                       "0 0 15px var(--primary)",
                       "0 0 45px var(--primary)",
                       "0 0 15px var(--primary)"
                     ] // Refined Breathing Glow
                   }}
                   transition={{
                     duration: 4,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                   className="p-6 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)] text-[var(--primary)] backdrop-blur-sm"
                >
                   <motion.div
                      animate={{ rotate: [-4, 4, -4] }} // Smooth Gentle Sway
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                   >
                     <Icon name={service.icon} size={56} />
                   </motion.div>
                </motion.div>
              </motion.div>

              <span className="text-[var(--primary)] font-bold tracking-widest uppercase text-sm border-b border-[var(--primary)] pb-1">Professional Service</span>
            </div>

            <div>
              <h2 className="text-6xl md:text-8xl font-black text-white uppercase leading-none tracking-tight mb-4 drop-shadow-xl">
                {service.titleEn}
              </h2>
              <h3 className="text-5xl md:text-7xl font-arabic text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-white pb-2">
                {service.titleAr}
              </h3>
            </div>

            <p className="text-2xl text-slate-300 font-light max-w-2xl border-l-4 border-[var(--primary)] pl-6 leading-relaxed">
              {service.description}
            </p>

            {/* Video Button */}
            {service.videoUrl && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  boxShadow: [
                    "0 0 0px rgba(var(--primary), 0)", 
                    "0 0 20px var(--primary)", 
                    "0 0 0px rgba(var(--primary), 0)"
                  ] 
                }}
                transition={{ 
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }
                }}
                onClick={() => setIsVideoOpen(true)}
                className="mt-6 flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold transition-all group hover:border-[var(--primary)]"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-black flex items-center justify-center relative">
                   <div className="absolute inset-0 rounded-full bg-[var(--primary)] animate-ping opacity-20"></div>
                   <Icon name="Play" size={14} className="fill-current ml-0.5" />
                </div>
                <span>Watch Intro</span>
              </motion.button>
            )}
          </motion.div>

          {/* Features Glass Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full md:w-[500px] glass-card rounded-3xl p-8 border-t-4 border-t-[var(--primary)] bg-black/40 backdrop-blur-md"
          >
            <h4 className="text-white text-lg font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4 flex justify-between items-center">
              <span>Included</span>
              <Icon name="CheckCircle" className="text-[var(--primary)]" size={24} />
            </h4>
            
            <ul className="space-y-5">
              {service.features?.map((feature, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (idx * 0.1) }}
                  className="flex items-start gap-4 group"
                >
                  <div className="mt-1 w-5 h-5 rounded-full border border-[var(--primary)]/30 flex items-center justify-center bg-[var(--primary)]/10 group-hover:bg-[var(--primary)] transition-colors">
                    <div className="w-2 h-2 bg-[var(--primary)] rounded-full"></div>
                  </div>
                  <span className="text-xl text-slate-200 group-hover:text-white transition-colors">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
              <span className="text-slate-400 text-sm">Processing Time</span>
              <span className="text-black font-bold bg-[var(--primary)] px-4 py-1 rounded-lg shadow-lg">Fast Track</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Video Player Overlay */}
      <AnimatePresence>
        {isVideoOpen && service.videoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-center justify-center p-8"
          >
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 hover:border-white/40"
            >
              <Icon name="X" size={32} />
            </button>
            <div className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10 relative">
              <video 
                src={service.videoUrl} 
                controls 
                autoPlay={autoPlayVideo}
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- SURPRISE SLIDE (VIP/Golden Visa) ---
export const SurpriseSlide: React.FC = () => (
  <div className="h-full w-full flex items-center justify-center relative overflow-hidden">
    {/* Global Gold/Dark Atmosphere */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.15)_0%,transparent_70%)]" />
    
    <div className="z-10 w-full max-w-7xl px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      
      {/* Left Column: Text & Benefits */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="space-y-10"
      >
        <div>
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-600/20 to-yellow-800/20 border border-yellow-500/30 text-yellow-400 font-bold uppercase tracking-widest text-xs mb-6 shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          >
            <Icon name="Crown" size={14} className="fill-yellow-400" />
            <span>Exclusive Status</span>
          </motion.div>

          <h1 className="text-8xl md:text-[8rem] font-black leading-[0.9] tracking-tighter text-white">
            GOLDEN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-600 drop-shadow-sm">VISA</span>
          </h1>
          <h2 className="text-6xl font-arabic text-yellow-500 mt-4 font-bold drop-shadow-md">الإقامة الذهبية</h2>
        </div>

        <p className="text-xl text-slate-300 font-light leading-relaxed max-w-lg border-l-2 border-yellow-500/50 pl-6">
          Secure your future in the UAE with a long-term residency. Enjoy stability, freedom, and exclusive benefits for you and your family.
        </p>

        <div className="grid grid-cols-2 gap-6">
          {[
            { icon: 'Crown', title: '10 Years', sub: 'Renewable Residency' },
            { icon: 'ShieldCheck', title: 'No Sponsor', sub: '100% Ownership' },
            { icon: 'Users', title: 'Family', sub: 'Full Sponsorship' },
            { icon: 'Globe', title: 'Travel', sub: 'No Entry Restrictions' },
          ].map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 + (i * 0.1) }}
               className="flex items-center gap-4 group"
             >
               <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500 group-hover:text-black transition-all shadow-lg">
                 <Icon name={item.icon} size={24} />
               </div>
               <div>
                 <div className="text-lg font-bold text-white leading-none mb-1">{item.title}</div>
                 <div className="text-xs text-slate-400 uppercase tracking-wide">{item.sub}</div>
               </div>
             </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right Column: Visual Card Presentation */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative perspective-1000 hidden md:block"
      >
        {/* Floating Card */}
        <motion.div 
          animate={{ y: [-15, 15, -15], rotateX: [2, -2, 2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full aspect-[1.586/1] rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-black border border-yellow-500/30 shadow-[0_20px_100px_-20px_rgba(234,179,8,0.3)] overflow-hidden backdrop-blur-xl group"
        >
          {/* Card Textures */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,224,71,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
          
          {/* Shimmer Effect */}
          <motion.div 
             className="absolute top-0 bottom-0 width-[200%] bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
             animate={{ left: ['-100%', '200%'] }}
             transition={{ duration: 3, repeat: Infinity, repeatDelay: 3 }}
          />

          <div className="absolute inset-0 p-10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-yellow-500/20 border border-yellow-500 flex items-center justify-center">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Emblem_of_the_United_Arab_Emirates.svg" alt="UAE" className="w-8 h-8 opacity-80 invert brightness-0 sepia saturate-100 hue-rotate-[5deg]" />
                 </div>
                 <div className="text-xs font-bold text-yellow-500/80 uppercase tracking-[0.2em]">United Arab Emirates</div>
               </div>
               <Icon name="Wifi" className="text-white/20 rotate-90" size={32} />
            </div>

            <div className="space-y-2">
               <div className="text-sm text-yellow-500/60 uppercase tracking-widest font-bold">Residency Visa</div>
               <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 font-mono tracking-widest drop-shadow-sm">
                 GOLDEN
               </div>
            </div>

            <div className="flex justify-between items-end">
               <div className="space-y-1">
                 <div className="text-[10px] text-slate-500 uppercase">Card Holder</div>
                 <div className="text-lg font-bold text-white tracking-wider">PREMIUM RESIDENT</div>
               </div>
               <div className="text-yellow-500 opacity-80">
                 <Icon name="Crown" size={48} />
               </div>
            </div>
          </div>
        </motion.div>

        {/* Reflection Element */}
        <div className="absolute -bottom-12 left-10 right-10 h-12 bg-black/50 blur-xl rounded-[100%] opacity-40"></div>
      </motion.div>

    </div>
  </div>
);

// --- REVIEWS & TRUST SLIDE ---
export const ReviewsSlide: React.FC = () => {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview(prev => (prev + 1) % REVIEWS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full w-full flex items-center justify-center relative overflow-hidden px-8">
      <div className="z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Stats & Introduction */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div>
             <h2 className="text-6xl font-black text-white uppercase tracking-tight leading-none mb-4">
               Trusted By <br />
               <span className="text-[var(--primary)]">Thousands</span>
             </h2>
             <h3 className="text-4xl font-arabic text-slate-300">موثوق به من قبل الآلاف</h3>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {[
              { label: "Years Experience", value: "5+", icon: "Trophy" },
              { label: "Happy Clients", value: "10k+", icon: "Users" },
              { label: "Visas Processed", value: "25k+", icon: "FileText" },
              { label: "Service Rating", value: "4.9", icon: "Star" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="glass-card p-6 rounded-2xl border border-white/10"
              >
                <div className="flex items-center gap-3 mb-2 text-[var(--primary)]">
                  <Icon name={stat.icon} size={24} />
                  <span className="text-3xl font-black">{stat.value}</span>
                </div>
                <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Rotating Testimonials */}
        <div className="relative h-[400px] flex items-center justify-center perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview}
              initial={{ opacity: 0, rotateX: -20, y: 50 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 20, y: -50 }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="absolute w-full max-w-lg glass-card p-10 rounded-[2.5rem] border border-[var(--primary)]/20 shadow-2xl bg-black/40 backdrop-blur-xl"
            >
               <div className="absolute -top-6 -left-6 w-16 h-16 bg-[var(--primary)] text-black rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
                 <Icon name="Quote" size={32} />
               </div>

               <div className="flex gap-1 mb-6">
                 {[...Array(5)].map((_, i) => (
                   <Icon key={i} name="Star" size={20} className="fill-yellow-400 text-yellow-400" />
                 ))}
               </div>

               <p className="text-2xl font-light text-slate-200 leading-relaxed italic mb-8">
                 "{REVIEWS[currentReview].text}"
               </p>

               <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-slate-300">
                   <Icon name="Users" size={24} />
                 </div>
                 <div>
                   <div className="text-lg font-bold text-white">{REVIEWS[currentReview].name}</div>
                   <div className="text-sm text-[var(--primary)]">Verified Customer</div>
                 </div>
               </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

// --- PARTNERS SLIDE ---
export const PartnersSlide: React.FC = () => (
  <div className="h-full w-full flex flex-col items-center justify-center p-8 relative">
    <div className="z-10 w-full max-w-7xl">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-6xl font-black text-white tracking-tight uppercase">Strategic Partners</h2>
        <h3 className="text-4xl font-arabic text-[var(--primary)]">شركاؤنا الاستراتيجيون</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {GOV_PARTNERS.map((partner, idx) => (
          <motion.div
            key={partner.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 rounded-3xl flex flex-col items-center justify-center gap-6 group hover:bg-white/10 transition-all border border-white/10 relative overflow-hidden h-64"
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" 
              style={{ background: `radial-gradient(circle at center, ${partner.color}, transparent)` }}
            />
            
            <div 
              className="w-24 h-24 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 shadow-2xl z-10 group-hover:scale-110 transition-transform duration-300"
              style={{ color: partner.color, borderColor: `${partner.color}40` }}
            >
              <Icon name={partner.icon || 'Building'} size={48} />
            </div>
            
            <div className="text-center z-10">
              <h4 className="text-3xl font-bold text-white mb-2 tracking-tight">{partner.name}</h4>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-widest leading-relaxed">{partner.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

// --- INFO SLIDE ---
export const InfoSlide: React.FC = () => (
  <div className="h-full w-full flex items-center justify-center p-8 relative">
    {/* Global background handles base layer */}
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920')] bg-cover opacity-10 mix-blend-overlay"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

    <div className="z-10 w-full max-w-7xl text-center">
      <div className="mb-16">
        <h2 className="text-6xl font-black text-white mb-4">Why Choose Us?</h2>
        <h3 className="text-4xl font-arabic text-[var(--primary)]">لماذا تختارنا؟</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: 'Zap', title: 'Speed', desc: 'Express processing for urgent needs' },
          { icon: 'ShieldCheck', title: 'Trusted', desc: 'Secure data handling guaranteed' },
          { icon: 'UserCheck', title: 'Expert', desc: 'Certified PROs at your service' },
          { icon: 'Globe', title: 'Global', desc: 'Support in 5+ languages' },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 rounded-3xl hover:bg-white/10 transition-colors group border-t-2 border-transparent hover:border-[var(--primary)]"
          >
            <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 mx-auto group-hover:scale-110 transition-transform text-[var(--primary)]`}>
              <Icon name={item.icon === 'Zap' ? 'Sparkles' : item.icon} size={40} />
            </div>
            <h4 className="text-2xl font-bold text-white mb-3">{item.title}</h4>
            <p className="text-slate-400 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

// --- CONTACT SLIDE ---
interface ContactSlideProps {
  companyDetails: CompanyDetails;
}

export const ContactSlide: React.FC<ContactSlideProps> = ({ companyDetails }) => {
  const hasWhatsapp = !!companyDetails.whatsappQr;
  // Location is always displayed, either custom or generated.

  return (
    <div className="h-full w-full flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background is global tech grid */}

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 w-full max-w-7xl glass-card rounded-[40px] overflow-hidden flex flex-col md:flex-row h-[70vh] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] bg-transparent"
      >
        {/* Left Info Panel - Translucent to show grid */}
        <div className="w-full md:w-3/5 p-12 md:p-16 flex flex-col justify-between bg-black/60 backdrop-blur-xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/5 rounded-bl-[100px] pointer-events-none"></div>

          <div>
            <h2 className="text-7xl font-black text-white mb-4 tracking-tight">Contact Us</h2>
            <h3 className="text-5xl font-arabic text-[var(--primary)]">اتصل بنا</h3>
          </div>

          <div className="space-y-12">
            <div className="flex items-center gap-8 group">
              <div className="w-20 h-20 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center border border-[var(--primary)]/30 group-hover:bg-[var(--primary)] group-hover:text-black transition-colors">
                <Icon name="Phone" size={40} />
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Call / WhatsApp</p>
                <p className="text-5xl font-bold text-white">{companyDetails.mobile}</p>
                <p className="text-xl text-slate-300 mt-1">{companyDetails.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-8 group">
              <div className="w-20 h-20 rounded-2xl bg-white/5 text-slate-300 flex items-center justify-center border border-white/10 group-hover:bg-white/10 group-hover:text-white transition-colors">
                <Icon name="MapPin" size={40} />
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Visit Us</p>
                <p className="text-2xl font-semibold text-white leading-tight max-w-md">{companyDetails.location}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
             {['Sat-Thu: 9AM-1PM & 5PM-10PM', 'Fri: 9AM-12PM & 5PM-10PM'].map(time => (
               <div key={time} className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-mono text-slate-300">
                 {time}
               </div>
             ))}
          </div>
        </div>

        {/* Right QR Panel */}
        <div className="w-full md:w-2/5 bg-[var(--primary)] relative flex flex-col items-center justify-center overflow-hidden p-8">
          <div className="absolute inset-0 bg-black/10 z-0"></div>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px]"></div>

          <div className={`relative z-10 w-full h-full flex flex-col items-center ${hasWhatsapp ? 'justify-evenly' : 'justify-center'}`}>
             
             {hasWhatsapp && (
                <div className="flex flex-col items-center gap-4">
                   <motion.div 
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                     className="p-4 bg-white rounded-3xl shadow-2xl w-48 h-48 flex items-center justify-center transform rotate-2 hover:rotate-0 transition-transform duration-300"
                   >
                      <img 
                        src={companyDetails.whatsappQr} 
                        alt="WhatsApp QR"
                        className="w-full h-full object-contain" 
                      />
                   </motion.div>
                   <div className="flex items-center gap-2 text-black font-bold uppercase tracking-widest text-xs bg-white/20 px-4 py-1.5 rounded-full border border-black/5">
                      <Icon name="MessageSquare" size={14} />
                      <span>Scan to Chat</span>
                   </div>
                </div>
             )}

             <div className="flex flex-col items-center gap-4">
                <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ type: "spring", stiffness: 200, delay: hasWhatsapp ? 0.4 : 0.2 }}
                   className={`p-4 bg-white rounded-3xl shadow-2xl w-48 h-48 flex items-center justify-center transform ${hasWhatsapp ? '-rotate-2' : 'rotate-0'} hover:rotate-0 transition-transform duration-300`}
                >
                  <img 
                    src={companyDetails.locationQr || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://maps.google.com/?q=${encodeURIComponent(companyDetails.location)}`} 
                    alt="Location QR"
                    className="w-full h-full object-contain" 
                  />
                </motion.div>
                <div className="flex items-center gap-2 text-black font-bold uppercase tracking-widest text-xs bg-white/20 px-4 py-1.5 rounded-full border border-black/5">
                    <Icon name="MapPin" size={14} />
                    <span>Scan for Location</span>
                </div>
             </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
