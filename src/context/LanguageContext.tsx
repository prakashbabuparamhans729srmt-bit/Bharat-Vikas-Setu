
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 
  | 'hi' | 'bn' | 'mr' | 'ta' | 'te' | 'gu' | 'pa' | 'kn' | 'ml' | 'as' 
  | 'or' | 'ne' | 'ko' | 'mn' | 'br' | 'do' | 'sd' | 'sat' | 'mai' | 'sa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const languages = [
  { code: 'hi', name: 'हिंदी', native: 'हिंदी' },
  { code: 'bn', name: 'बंगाली', native: 'বাংলা' },
  { code: 'mr', name: 'मराठी', native: 'मराठी' },
  { code: 'ta', name: 'तमिल', native: 'தமிழ்' },
  { code: 'te', name: 'तेलगु', native: 'తెలుగు' },
  { code: 'gu', name: 'गुजराती', native: 'ગુજરાતી' },
  { code: 'pa', name: 'पंजाबी', native: 'ਪੰਜਾਬੀ' },
  { code: 'kn', name: 'कन्नड़', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'मलयालम', native: 'മലയാളം' },
  { code: 'as', name: 'असमिया', native: 'অসমীয়া' },
  { code: 'or', name: 'ओड़िया', native: 'ଓଡ଼ିଆ' },
  { code: 'ne', name: 'नेपाली', native: 'नेपाली' },
  { code: 'ko', name: 'कोंकणी', native: 'कोंकणी' },
  { code: 'mn', name: 'मणिपुरी', native: 'মণিপুরী' },
  { code: 'br', name: 'बोडो', native: 'बर' },
  { code: 'do', name: 'डोगरी', native: 'डोगरी' },
  { code: 'sd', name: 'सिंधी', native: 'सिंधी' },
  { code: 'sat', name: 'संथाली', native: 'সাঁওতালি' },
  { code: 'mai', name: 'मैथिली', native: 'मैथिली' },
  { code: 'sa', name: 'संस्कृत', native: 'संस्कृत' },
] as const;

import { translations } from '@/lib/translations';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hi');

  const t = (key: string) => {
    return translations[language]?.[key] || translations['hi']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
