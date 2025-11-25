
export interface ServiceItem {
  id: string;
  titleEn: string;
  titleAr: string;
  description: string;
  icon: string;
  image: string;
  gallery?: string[]; // Array of additional images for carousel
  features?: string[];
  videoUrl?: string;
}

export enum AppMode {
  PRESENTATION = 'PRESENTATION',
  ASSISTANT = 'ASSISTANT',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface SlideConfig {
  id: number;
  duration: number; // seconds
  type: 'hero' | 'service-detail' | 'info' | 'contact' | 'surprise' | 'partners' | 'reviews';
  serviceId?: string;
}

export interface CompanyDetails {
  nameEn: string;
  nameAr: string;
  mobile: string;
  phone: string;
  location: string;
  logo?: string;
  whatsappQr?: string;
  locationQr?: string;
}

export interface AppSettings {
  showTicker: boolean;
  tickerMessages: string[];
  showAssistantButton: boolean;
  showAmbience: boolean;
  speedMultiplier: number;
  isAutoPlay: boolean;
  videoAutoPlay: boolean;
  themeColor: string;
  autoThemeChange: boolean;
  themeChangeInterval: number; // in seconds
  backgroundStyle: 'default' | 'nebula' | 'flow';
  fontFamily: 'outfit' | 'inter' | 'cairo';
  transitionType: 'fade' | 'slide' | 'zoom';
  languageMode: 'bilingual' | 'english' | 'arabic';
  timeFormat: '12h' | '24h';
  clockLocale: 'en-US' | 'ar-AE';
  autoToggleClock: boolean;
  enabledServices: string[];
  // Slide Visibility Controls
  showSurpriseSlide: boolean;
  showReviewsSlide: boolean;
  showPartnersSlide: boolean;
  showInfoSlide: boolean;
}