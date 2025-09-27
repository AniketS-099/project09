import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Home Page
    'home.title': 'Identify Your Animal\'s Breed with AI',
    'home.tagline': 'Click. Identify. Know your breed.',
    'home.cta': 'Identify Breed Now',
    'home.features.title': 'Why Choose Our AI?',
    'home.features.accurate': 'Highly Accurate',
    'home.features.accurate.desc': 'Advanced AI models trained on Indian cattle breeds',
    'home.features.fast': 'Instant Results',
    'home.features.fast.desc': 'Get breed identification in seconds',
    'home.features.offline': 'Works Offline',
    'home.features.offline.desc': 'Upload images anytime, anywhere',
    
    // Navigation
    'nav.home': 'Home',
    'nav.identify': 'Identify',
    'nav.breeds': 'Breeds',
    'nav.dashboard': 'Dashboard',
    
    // Identify Page
    'identify.title': 'Upload Animal Photo',
    'identify.subtitle': 'Take or upload a clear photo of your cattle/buffalo',
    'identify.upload': 'Choose Photo',
    'identify.camera': 'Take Photo',
    'identify.analyze': 'Identify Breed',
    'identify.results.title': 'Breed Identification Results',
    'identify.confidence': 'Confidence',
    
    // Breed Info
    'breed.origin': 'Origin',
    'breed.milkYield': 'Milk Yield',
    'breed.features': 'Key Features',
  },
  hi: {
    // Home Page
    'home.title': 'AI से पशु की नस्ल पहचानें',
    'home.tagline': 'फोटो खींचें। पहचानें। नस्ल जानें।',
    'home.cta': 'नस्ल पहचानें',
    'home.features.title': 'हमारे AI को क्यों चुनें?',
    'home.features.accurate': 'अत्यधिक सटीक',
    'home.features.accurate.desc': 'भारतीय पशु नस्लों पर प्रशिक्षित उन्नत AI मॉडल',
    'home.features.fast': 'तुरंत परिणाम',
    'home.features.fast.desc': 'सेकंडों में नस्ल की पहचान पाएं',
    'home.features.offline': 'ऑफलाइन काम करता है',
    'home.features.offline.desc': 'कभी भी, कहीं भी तस्वीरें अपलोड करें',
    
    // Navigation
    'nav.home': 'मुख्य',
    'nav.identify': 'पहचानें',
    'nav.breeds': 'नस्लें',
    'nav.dashboard': 'डैशबोर्ड',
    
    // Identify Page
    'identify.title': 'पशु की तस्वीर अपलोड करें',
    'identify.subtitle': 'अपने गाय/भैंस की स्पष्ट तस्वीर लें या अपलोड करें',
    'identify.upload': 'तस्वीर चुनें',
    'identify.camera': 'तस्वीर लें',
    'identify.analyze': 'नस्ल पहचानें',
    'identify.results.title': 'नस्ल पहचान के परिणाम',
    'identify.confidence': 'विश्वसनीयता',
    
    // Breed Info
    'breed.origin': 'मूल स्थान',
    'breed.milkYield': 'दूध उत्पादन',
    'breed.features': 'मुख्य विशेषताएं',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('hi'); // Default to Hindi

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}