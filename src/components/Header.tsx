
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Zap, 
  Menu, 
  Bell, 
  Globe, 
  Check, 
  Settings, 
  Image as ImageIcon, 
  Users, 
  LayoutDashboard, 
  FilePlus,
  BarChart3,
  MessageSquare,
  Map as MapIcon,
  BookMarked,
  Video,
  Award,
  GraduationCap,
  Briefcase,
  Box,
  Calendar,
  HandHeart,
  TrendingUp,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { useLanguage, languages } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { t, setLanguage, language } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-primary/10 bg-[#070707]/95 backdrop-blur-xl shadow-md transition-colors">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/home" className="flex items-center space-x-3 group">
            <div className="bg-primary/5 p-3 rounded-2xl group-hover:bg-primary/20 transition-all border-2 border-primary/20 shadow-lg">
              <span className="text-4xl filter drop-shadow-md">🇮🇳</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black font-headline tracking-tighter text-white leading-none glow-text">
                भारत विकास सेतु
              </span>
              <span className="text-[11px] font-black text-secondary uppercase tracking-[0.3em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>
          <nav className="hidden xl:flex items-center space-x-3 ml-2 text-[8px] font-black uppercase tracking-widest overflow-x-auto pb-2 scrollbar-hide">
            <Link href="/home" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              होम
            </Link>
            <Link href="/schemes" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <BookMarked className="w-3 h-3 text-primary active-icon" /> योजनाएं
            </Link>
            <Link href="/map" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <MapIcon className="w-3 h-3 text-primary active-icon" /> मैप
            </Link>
            <Link href="/e-learning" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <GraduationCap className="w-3 h-3 text-primary active-icon" /> शिक्षा
            </Link>
            <Link href="/opportunities" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Briefcase className="w-3 h-3 text-primary active-icon" /> अवसर
            </Link>
            <Link href="/inventory" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Box className="w-3 h-3 text-primary active-icon" /> स्टॉक
            </Link>
            <Link href="/events" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Calendar className="w-3 h-3 text-primary active-icon" /> इवेंट्स
            </Link>
            <Link href="/funding" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <HandHeart className="w-3 h-3 text-primary active-icon" /> फंडिंग
            </Link>
            <Link href="/impact" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <TrendingUp className="w-3 h-3 text-primary active-icon" /> इम्पैक्ट
            </Link>
            <Link href="/certificates" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Award className="w-3 h-3 text-primary active-icon" /> सर्टिफिकेट
            </Link>
            <Link href="/consultation" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Video className="w-3 h-3 text-primary active-icon" /> परामर्श
            </Link>
            <Link href="/analytics" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <BarChart3 className="w-3 h-3 text-primary active-icon" /> डेटा
            </Link>
            <Link href="/dashboard" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <LayoutDashboard className="w-3 h-3 text-primary active-icon" /> प्रोफाइल
            </Link>
            <Link href="/admin" className="text-white/60 hover:text-primary transition-all flex items-center gap-1 shrink-0">
              <Lock className="w-3 h-3 text-red-500 active-icon" /> एडमिन
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="relative cursor-pointer group">
                <Globe className="h-8 w-8 text-primary active-icon" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#161C21] border-primary/20 text-white max-h-[400px] overflow-y-auto w-56 rounded-2xl shadow-2xl">
              {languages.map((lang) => (
                <DropdownMenuItem 
                  key={lang.code} 
                  onClick={() => setLanguage(lang.code as any)}
                  className="flex items-center justify-between p-4 hover:bg-primary/10 focus:bg-primary/10 cursor-pointer rounded-xl m-1 transition-all"
                >
                  <span className="font-bold">{lang.native}</span>
                  {language === lang.code && <Check className="h-4 w-4 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="relative">
             <Bell className="h-8 w-8 text-primary active-icon cursor-pointer hover:scale-110" />
             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-600 rounded-full border-2 border-[#070707] animate-bounce"></span>
          </div>
          <Button asChild className="bg-primary text-black hover:bg-primary/90 font-black px-6 h-14 rounded-2xl shadow-[0_10px_30px_rgba(7,241,214,0.3)] hover:scale-105 transition-all">
            <Link href="/blog/create" className="flex items-center gap-2">
              <FilePlus className="h-5 w-5 active-icon text-black" /> पोस्ट
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="xl:hidden text-primary">
            <Menu className="h-8 w-8" />
          </Button>
        </div>
      </div>
    </header>
  );
}
