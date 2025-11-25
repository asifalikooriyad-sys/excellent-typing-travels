
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroSlide, ServiceDetailSlide, InfoSlide, ContactSlide, SurpriseSlide, PartnersSlide, ReviewsSlide } from './components/Slides';
import Assistant from './components/Assistant';
import SettingsModal from './components/SettingsModal';
import { SLIDES, DEFAULT_COMPANY_DETAILS, SERVICES, DEFAULT_APP_SETTINGS, THEME_COLORS } from './constants';
import { AppMode, CompanyDetails, AppSettings } from './types';
import Icon from './components/Icon';

// --- DYNAMIC BACKGROUND COMPONENT ---
const DynamicBackground: React.FC<{ type: string; style: 'default' | 'nebula' | 'flow' }> = ({ type, style }) => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#020205]">
      <AnimatePresence mode="popLayout">
        
        {/* --- STYLE: NEBULA (Stars & Space) --- */}
        {style === 'nebula' && (
          <motion.div
            key="nebula-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
             {/* Deep Space Gradient */}
             <div className="absolute inset-0 bg-gradient-to-b from-[#020205] via-[#090915] to-[#020205]"></div>
             
             {/* Twinkling Stars */}
             <div className="absolute inset-0">
                {[...Array(50)].map((_, i) => (
                   <motion.div
                     key={`star-${i}`}
                     className="absolute bg-white rounded-full"
                     style={{
                       width: Math.random() * 2 + 1 + 'px',
                       height: Math.random() * 2 + 1 + 'px',
                       left: Math.random() * 100 + '%',
                       top: Math.random() * 100 + '%'
                     }}
                     animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
                     transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
                   />
                ))}
             </div>

             {/* Nebula Clouds (Hero Only) */}
             {type === 'hero' && (
                <motion.div 
                   animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                   transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
                   className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,var(--primary)_180deg,transparent_360deg)] opacity-10 blur-[100px]"
                />
             )}

             {/* Constellations (Service Only) */}
             {type === 'service-detail' && (
                <svg className="absolute inset-0 w-full h-full opacity-30">
                   {[...Array(10)].map((_, i) => (
                      <motion.line
                        key={`line-${i}`}
                        x1={Math.random() * 100 + "%"}
                        y1={Math.random() * 100 + "%"}
                        x2={Math.random() * 100 + "%"}
                        y2={Math.random() * 100 + "%"}
                        stroke="white"
                        strokeWidth="0.5"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.5 }}
                        transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', delay: i }}
                      />
                   ))}
                </svg>
             )}
          </motion.div>
        )}

        {/* --- STYLE: FLOW (Liquid & Organic) --- */}
        {style === 'flow' && (
          <motion.div
            key="flow-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#050510]"
          >
             {/* Moving Orbs */}
             <motion.div 
               animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
               transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
               className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-[var(--primary)] rounded-full blur-[150px] opacity-20"
             />
             <motion.div 
               animate={{ x: [0, -100, 0], y: [0, 50, 0], scale: [1, 1.3, 1] }}
               transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
               className="absolute bottom-1/4 right-1/4 w-[60vw] h-[60vw] bg-blue-600 rounded-full blur-[150px] opacity-10"
             />

             {/* SVG Waves */}
             <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-20">
                <svg viewBox="0 0 1440 320" className="w-full h-full preserve-3d">
                   <motion.path 
                     fill="var(--primary)" 
                     d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                     animate={{ d: [
                       "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                       "M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,170.7C672,181,768,235,864,240C960,245,1056,203,1152,192C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                       "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                     ] }}
                     transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                   />
                </svg>
             </div>
          </motion.div>
        )}

        {/* --- STYLE: DEFAULT (Cyber/Glass) --- */}
        {style === 'default' && (
          <>
            {/* HERO BACKGROUND - Soft Gradient Blobs */}
            {type === 'hero' && (
              <motion.div
                key="hero-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0"
              >
                 <div className="absolute inset-0 bg-gradient-to-br from-[#050508] via-[#0a0a1a] to-[#050508]"></div>
                 <motion.div 
                   animate={{ 
                     scale: [1, 1.5, 1], 
                     opacity: [0.15, 0.3, 0.15],
                     x: [0, 50, 0],
                     y: [0, -30, 0]
                   }}
                   transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute top-0 left-0 w-[70vw] h-[70vw] bg-[var(--primary)] rounded-full blur-[180px] opacity-20"
                 />
                 <motion.div 
                   animate={{ 
                     scale: [1, 1.4, 1], 
                     opacity: [0.1, 0.25, 0.1],
                     x: [0, -50, 0],
                     y: [0, 50, 0]
                   }}
                   transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                   className="absolute bottom-0 right-0 w-[80vw] h-[80vw] bg-indigo-900/40 rounded-full blur-[200px] opacity-10"
                 />
              </motion.div>
            )}

            {/* SERVICE BACKGROUND - Network Grid */}
            {type === 'service-detail' && (
              <motion.div
                key="service-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-black"
              >
                {/* Hex Grid SVG Pattern */}
                <div className="absolute inset-0 opacity-30">
                   <svg width="100%" height="100%">
                     <pattern id="hexGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                       <path d="M30 0 L60 17.32 L60 51.96 L30 69.28 L0 51.96 L0 17.32 Z" fill="none" stroke="var(--primary)" strokeWidth="0.5" />
                     </pattern>
                     <rect width="100%" height="100%" fill="url(#hexGrid)" />
                   </svg>
                </div>
                
                {/* Animated Connections */}
                <div className="absolute inset-0">
                   {[...Array(5)].map((_, i) => (
                     <motion.div
                       key={i}
                       className="absolute h-[1px] bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent w-full opacity-30"
                       style={{ top: (i + 1) * 20 + '%' }}
                       animate={{ x: ['-100%', '100%'] }}
                       transition={{ duration: 8 + i, repeat: Infinity, ease: 'linear' }}
                     />
                   ))}
                   {[...Array(5)].map((_, i) => (
                     <motion.div
                       key={`v-${i}`}
                       className="absolute w-[1px] bg-gradient-to-b from-transparent via-[var(--primary)] to-transparent h-full opacity-30"
                       style={{ left: (i + 1) * 16 + '%' }}
                       animate={{ y: ['-100%', '100%'] }}
                       transition={{ duration: 10 + i, repeat: Infinity, ease: 'linear', delay: i }}
                     />
                   ))}
                </div>

                {/* Moving Light Beam */}
                <motion.div 
                   animate={{ top: ['-20%', '120%'], opacity: [0, 0.5, 0] }}
                   transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                   className="absolute left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[var(--primary)]/10 to-transparent blur-2xl"
                />
              </motion.div>
            )}

            {/* CONTACT & INFO BACKGROUND - Tech Circuit Grid */}
            {(type === 'contact' || type === 'info' || type === 'partners' || type === 'reviews') && (
              <motion.div
                key="tech-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-[#050508]"
              >
                 <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
                 <motion.div 
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)]"
                    animate={{ opacity: [0.8, 0.6, 0.8] }}
                    transition={{ duration: 5, repeat: Infinity }}
                 />
                 {/* Random blinking nodes */}
                 {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-[var(--primary)]"
                      style={{
                        left: Math.floor(Math.random() * 25) * 40 + 'px',
                        top: Math.floor(Math.random() * 20) * 40 + 'px',
                      }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 5 }}
                    />
                 ))}
              </motion.div>
            )}

            {/* SURPRISE BACKGROUND - Gold Dust Void */}
            {type === 'surprise' && (
              <motion.div
                key="surprise-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-black"
              >
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_60%)] opacity-10 blur-[120px]"></div>
                 {[...Array(50)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-[var(--primary)] rounded-full shadow-[0_0_5px_var(--primary)]"
                      initial={{ 
                        x: Math.random() * window.innerWidth, 
                        y: window.innerHeight + 10,
                        opacity: 0 
                      }}
                      animate={{ 
                        y: -100,
                        opacity: [0, 0.8, 0],
                        scale: [0.5, 1.5, 0.5]
                      }}
                      transition={{ 
                        duration: Math.random() * 5 + 5, 
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "linear"
                      }}
                    />
                 ))}
              </motion.div>
            )}
          </>
        )}

      </AnimatePresence>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [mode, setMode] = useState<AppMode>(AppMode.PRESENTATION);
  const [progress, setProgress] = useState(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  
  // Navigation Dock State
  const [showControls, setShowControls] = useState(false);
  const [isSlideMenuOpen, setIsSlideMenuOpen] = useState(false);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Settings State with Smart Migration for New Services
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('appSettings');
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = { ...DEFAULT_APP_SETTINGS, ...parsed };
      
      // MIGRATION FIX: If the code has services that are missing from the saved enabledServices list,
      // we assume they are NEW additions and should be enabled by default.
      
      const savedEnabled = parsed.enabledServices || [];
      const allCurrentServiceIds = SERVICES.map(s => s.id);
      
      const missingServices = allCurrentServiceIds.filter(id => !savedEnabled.includes(id));
      
      if (missingServices.length > 0) {
        merged.enabledServices = [...(merged.enabledServices || []), ...missingServices];
        merged.enabledServices = Array.from(new Set(merged.enabledServices));
      }
      
      return merged;
    }
    return DEFAULT_APP_SETTINGS;
  });

  // Company Details State
  const [companyDetails, setCompanyDetails] = useState<CompanyDetails>(() => {
    const saved = localStorage.getItem('companyDetails');
    return saved ? JSON.parse(saved) : DEFAULT_COMPANY_DETAILS;
  });

  // Clock State for sliding functionality
  const [clockDisplayLocale, setClockDisplayLocale] = useState<string>(settings.clockLocale || 'en-US');

  // Filter slides based on settings
  const filteredSlides = useMemo(() => {
    return SLIDES.filter(slide => {
      // Toggle visibility based on slide type settings
      if (slide.type === 'hero') return true; // Always show home
      if (slide.type === 'surprise' && !settings.showSurpriseSlide) return false;
      if (slide.type === 'reviews' && !settings.showReviewsSlide) return false;
      if (slide.type === 'partners' && !settings.showPartnersSlide) return false;
      if (slide.type === 'info' && !settings.showInfoSlide) return false;
      
      // For service slides, check enabled services list
      if (slide.type === 'service-detail') {
        return settings.enabledServices?.includes(slide.serviceId!) ?? true;
      }
      
      return true;
    });
  }, [
    settings.enabledServices, 
    settings.showSurpriseSlide, 
    settings.showReviewsSlide, 
    settings.showPartnersSlide, 
    settings.showInfoSlide
  ]);

  // Adjust current slide index if it goes out of bounds after filtering
  useEffect(() => {
    if (currentSlideIndex >= filteredSlides.length) {
      setCurrentSlideIndex(0);
    }
  }, [filteredSlides.length]);

  const currentSlideConfig = filteredSlides[currentSlideIndex] || filteredSlides[0] || SLIDES[0];

  // Persist Settings & Apply Global Styles
  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    // Apply theme color
    document.documentElement.style.setProperty('--primary', settings.themeColor);
    
    // Apply Font Family
    const fontMap = {
      'outfit': "'Outfit', 'Cairo', sans-serif", // Added Cairo as fallback for Arabic
      'inter': "'Inter', 'Cairo', sans-serif",   // Added Cairo as fallback for Arabic
      'cairo': "'Cairo', sans-serif",
    };
    document.body.style.fontFamily = fontMap[settings.fontFamily || 'outfit'];

  }, [settings]);

  // Theme Cycling Logic
  useEffect(() => {
    if (!settings.autoThemeChange) return;

    const intervalId = setInterval(() => {
      setSettings(prev => {
        const currentIndex = THEME_COLORS.findIndex(c => c.value === prev.themeColor);
        // If current color is not in the list (e.g. custom or legacy), start from 0
        const nextIndex = (currentIndex === -1) ? 0 : (currentIndex + 1) % THEME_COLORS.length;
        return { ...prev, themeColor: THEME_COLORS[nextIndex].value };
      });
    }, settings.themeChangeInterval * 1000);

    return () => clearInterval(intervalId);
  }, [settings.autoThemeChange, settings.themeChangeInterval]);

  // Persist Company Details
  useEffect(() => {
    localStorage.setItem('companyDetails', JSON.stringify(companyDetails));
  }, [companyDetails]);

  // Clock Timer
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Clock Locale Sliding Logic
  useEffect(() => {
    if (!settings.autoToggleClock) {
        setClockDisplayLocale(settings.clockLocale || 'en-US');
        return;
    }

    const interval = setInterval(() => {
        setClockDisplayLocale(prev => prev === 'en-US' ? 'ar-AE' : 'en-US');
    }, 5000);

    return () => clearInterval(interval);
  }, [settings.autoToggleClock, settings.clockLocale]);


  // Ticker Logic (Slide, Freeze 2s, Slide)
  useEffect(() => {
    if (!settings.showTicker || settings.tickerMessages.length === 0) return;
    
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % settings.tickerMessages.length);
    }, 4000); // 4 seconds total cycle (approx 1s anim, 2-3s freeze)

    return () => clearInterval(interval);
  }, [settings.tickerMessages, settings.showTicker]);

  // Auto-advance logic
  useEffect(() => {
    if (mode !== AppMode.PRESENTATION || !settings.isAutoPlay || isVideoPlaying) return;
    
    const intervalTime = 100;
    const duration = currentSlideConfig.duration * settings.speedMultiplier;
    const totalSteps = (duration * 1000) / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = (currentStep / totalSteps) * 100;
      setProgress(newProgress);

      if (currentStep >= totalSteps) {
        setCurrentSlideIndex((prev) => (prev + 1) % filteredSlides.length);
        currentStep = 0;
        setProgress(0);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [currentSlideIndex, currentSlideConfig.duration, mode, settings.isAutoPlay, settings.speedMultiplier, isVideoPlaying, filteredSlides.length]);

  useEffect(() => {
    setProgress(0);
    setIsVideoPlaying(false); // Reset video state on slide change
  }, [currentSlideIndex]);

  // Activity Monitor for Controls
  const handleUserActivity = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    
    // Only set auto-hide timer if the menu is NOT open
    if (!isSlideMenuOpen) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  // If menu opens, clear timeout to keep dock visible. If closes, restart timer.
  useEffect(() => {
    if (isSlideMenuOpen) {
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        setShowControls(true);
    } else {
        handleUserActivity();
    }
  }, [isSlideMenuOpen]);


  // Helper to change slide manually
  const changeSlide = (index: number) => {
    setCurrentSlideIndex(index);
    setProgress(0);
    setIsSlideMenuOpen(false); 
  };
  
  const togglePlay = () => {
     setSettings(prev => ({ ...prev, isAutoPlay: !prev.isAutoPlay }));
  };

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % filteredSlides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + filteredSlides.length) % filteredSlides.length);
    setProgress(0);
  };

  // Enhanced Transition Animations
  const transitionVariants = {
    fade: {
       initial: { opacity: 0, scale: 1.05, filter: 'blur(8px)' },
       animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
       exit: { opacity: 0, scale: 0.95, filter: 'blur(8px)' }
    },
    slide: {
       // Parallax Wipe: Slide enters from right with zoom out, old slide wipes left and fades
       initial: { x: '100%', opacity: 0, scale: 0.9 },
       animate: { x: '0%', opacity: 1, scale: 1 },
       exit: { x: '-20%', opacity: 0, scale: 0.95 }
    },
    zoom: {
       // Deep Lens Warp: Enters very large/blurry (from camera), exits small/blurry (into distance)
       initial: { scale: 1.5, opacity: 0, filter: 'blur(10px)' },
       animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
       exit: { scale: 0.5, opacity: 0, filter: 'blur(20px)' }
    }
  };

  const currentTransition = transitionVariants[settings.transitionType || 'fade'];

  return (
    <div 
      className="relative w-screen h-screen bg-black text-white overflow-hidden font-sans selection:bg-[var(--primary)] selection:text-black"
      onMouseMove={handleUserActivity}
      onClick={handleUserActivity}
      onTouchStart={handleUserActivity}
    >
        {/* Dynamic Background */}
        <DynamicBackground type={currentSlideConfig.type} style={settings.backgroundStyle} />

        {/* Loading/Transition Ambience */}
        <div className="absolute inset-0 z-0 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-[var(--primary)]/5 rounded-full blur-[100px] animate-pulse"></div>
        </div>

        {/* HEADER */}
        <header className="fixed top-0 left-0 right-0 z-30 p-6 flex justify-between items-start pointer-events-none">
            {/* Left: Company Logo/Name (Swapped) */}
            <div className="glass-panel px-6 py-3 rounded-2xl flex items-center gap-4 border border-white/10 pointer-events-auto shadow-2xl">
                <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 border border-[var(--primary)]/30 flex items-center justify-center p-2">
                     {companyDetails.logo ? (
                        <img src={companyDetails.logo} alt="Logo" className="w-full h-full object-contain" />
                     ) : (
                        <Icon name="Crown" className="text-[var(--primary)]" />
                     )}
                </div>
                <div className="text-left hidden md:block">
                    <h1 className="text-lg font-black text-white uppercase tracking-tighter leading-none">{companyDetails.nameEn}</h1>
                    <h2 className="text-sm font-arabic text-[var(--primary)] font-bold">{companyDetails.nameAr}</h2>
                </div>
            </div>

            {/* Right: Clock & Date (Swapped & Sliding) */}
            <div className="glass-panel px-6 py-3 rounded-2xl flex flex-col items-end border border-white/10 pointer-events-auto shadow-2xl overflow-hidden min-w-[180px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={clockDisplayLocale}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="flex flex-col items-end"
                    >
                        <div className={`text-3xl font-black text-white tracking-tight flex items-center gap-2 ${clockDisplayLocale === 'ar-AE' ? 'font-arabic' : ''}`}>
                            {currentTime.toLocaleTimeString(clockDisplayLocale, { hour12: settings.timeFormat === '12h', hour: '2-digit', minute: '2-digit' })}
                            <Icon name="Clock" size={24} className="text-[var(--primary)]" />
                        </div>
                        <div className={`text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 ${clockDisplayLocale === 'ar-AE' ? 'font-arabic' : ''}`}>
                            {currentTime.toLocaleDateString(clockDisplayLocale, { weekday: 'long', month: 'long', day: 'numeric' })}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="relative z-10 w-full h-full flex flex-col pt-24 pb-20">
            <div className="flex-1 relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlideConfig.id}
                        initial={currentTransition.initial}
                        animate={currentTransition.animate}
                        exit={currentTransition.exit}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                    >
                        {(() => {
                           switch(currentSlideConfig.type) {
                             case 'hero': return <HeroSlide companyDetails={companyDetails} />;
                             case 'service-detail': return <ServiceDetailSlide serviceId={currentSlideConfig.serviceId} onPauseChange={setIsVideoPlaying} autoPlayVideo={settings.videoAutoPlay} />;
                             case 'surprise': return <SurpriseSlide />;
                             case 'partners': return <PartnersSlide />;
                             case 'reviews': return <ReviewsSlide />;
                             case 'info': return <InfoSlide />;
                             case 'contact': return <ContactSlide companyDetails={companyDetails} />;
                             default: return null;
                           }
                        })()}
                    </motion.div>
                </AnimatePresence>
                
                {/* BACKDROP OVERLAY FOR MENU BLOCKING */}
                <AnimatePresence>
                    {isSlideMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm cursor-pointer"
                            onClick={() => setIsSlideMenuOpen(false)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </main>

        {/* FOOTER TICKER */}
        {settings.showTicker && settings.tickerMessages.length > 0 && (
            <div className="fixed bottom-8 left-8 z-20 max-w-4xl hidden md:block">
               <div className="glass-panel rounded-full px-6 py-2 flex items-center gap-4 border border-white/10 shadow-lg">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0"></div>
                  <span className="text-[10px] font-bold text-[var(--primary)] uppercase tracking-widest shrink-0">Updates</span>
                  <div className="h-4 w-[1px] bg-white/10 shrink-0"></div>
                  <div className="overflow-hidden w-[600px] h-5 relative">
                     <AnimatePresence mode="wait">
                         <motion.div 
                           key={tickerIndex}
                           initial={{ y: 20, opacity: 0 }}
                           animate={{ y: 0, opacity: 1 }}
                           exit={{ y: -20, opacity: 0 }}
                           transition={{ duration: 0.5, ease: "easeOut" }}
                           className="absolute top-0 left-0 w-full"
                         >
                           <p className="text-sm font-medium text-white truncate">{settings.tickerMessages[tickerIndex]}</p>
                         </motion.div>
                     </AnimatePresence>
                  </div>
               </div>
            </div>
        )}

        {/* NAVIGATION DOCK */}
        <AnimatePresence>
            {showControls && (
                <motion.div 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
                >
                    <div className="glass-card rounded-full px-3 py-2 flex items-center gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/20 relative">
                        
                        {/* Slide Selector Menu */}
                        <div className="relative">
                            <AnimatePresence>
                                {isSlideMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                        className="absolute bottom-full left-0 mb-4 w-64 max-h-60 overflow-y-auto glass-card rounded-2xl border border-white/10 shadow-2xl p-2 custom-scrollbar flex flex-col gap-1 origin-bottom-left"
                                    >
                                        {filteredSlides.map((slide, idx) => {
                                            let label = `Slide ${idx + 1}`;
                                            if (slide.type === 'hero') label = "Home";
                                            if (slide.type === 'surprise') label = "Golden Visa";
                                            if (slide.type === 'partners') label = "Partners";
                                            if (slide.type === 'reviews') label = "Reviews";
                                            if (slide.type === 'info') label = "Why Us";
                                            if (slide.type === 'contact') label = "Contact";
                                            if (slide.type === 'service-detail') {
                                                const s = SERVICES.find(srv => srv.id === slide.serviceId);
                                                if (s) label = s.titleEn;
                                            }

                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => changeSlide(idx)}
                                                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                                        currentSlideIndex === idx 
                                                        ? 'bg-[var(--primary)] text-black font-bold shadow-lg' 
                                                        : 'hover:bg-white/10 text-slate-300'
                                                    }`}
                                                >
                                                    {label}
                                                </button>
                                            )
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            
                            <button 
                                onClick={() => setIsSlideMenuOpen(!isSlideMenuOpen)}
                                className={`p-3 rounded-full hover:bg-white/10 transition-colors ${isSlideMenuOpen ? 'bg-white/20 text-white' : 'text-white/70'}`}
                            >
                                <Icon name="List" size={20} />
                            </button>
                        </div>
                        
                        <div className="w-[1px] h-6 bg-white/10"></div>

                        <button onClick={prevSlide} className="p-3 rounded-full hover:bg-white/10 text-white transition-colors">
                            <Icon name="ChevronLeft" size={20} />
                        </button>

                        <button 
                            onClick={togglePlay} 
                            className="w-12 h-12 rounded-full bg-[var(--primary)] text-black flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_15px_var(--primary)]"
                        >
                            <Icon name={settings.isAutoPlay ? "Pause" : "Play"} size={22} className="fill-current" />
                        </button>

                        <button onClick={nextSlide} className="p-3 rounded-full hover:bg-white/10 text-white transition-colors">
                            <Icon name="ChevronRight" size={20} />
                        </button>

                        <div className="w-[1px] h-6 bg-white/10"></div>

                        <button 
                            onClick={() => setIsSettingsOpen(true)}
                            className="p-3 rounded-full hover:bg-white/10 text-white/70 transition-colors"
                        >
                            <Icon name="Settings" size={20} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

        {/* SETTINGS MODAL */}
        <SettingsModal 
            isOpen={isSettingsOpen} 
            onClose={() => setIsSettingsOpen(false)} 
            settings={settings}
            onUpdateSettings={setSettings}
            companyDetails={companyDetails}
            onUpdateCompanyDetails={setCompanyDetails}
        />

        {/* AI ASSISTANT OVERLAY */}
        <AnimatePresence>
           {mode === AppMode.ASSISTANT && (
             <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
               <Assistant onClose={() => setMode(AppMode.PRESENTATION)} />
             </div>
           )}
        </AnimatePresence>

        {/* FLOATING AI BUTTON */}
        {settings.showAssistantButton && mode === AppMode.PRESENTATION && (
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMode(AppMode.ASSISTANT)}
                className="fixed bottom-8 right-8 z-30 w-16 h-16 rounded-full bg-gradient-to-r from-[var(--primary)] to-blue-500 text-white shadow-[0_0_30px_var(--primary)] flex items-center justify-center border-2 border-white/20"
            >
                <Icon name="MessageSquare" size={28} className="fill-white" />
            </motion.button>
        )}

    </div>
  );
};

export default App;
