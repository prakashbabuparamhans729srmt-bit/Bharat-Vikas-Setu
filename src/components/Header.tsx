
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
  Lock,
  ChevronRight,
  MoreHorizontal,
  Sparkles
} from 'lucide-react';
import { useLanguage, languages } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function Header() {
  const { t, setLanguage, language } = useLanguage();

  const primaryLinks = [
    { href: "/home", label: t('home'), icon: <Zap className="w-3 h-3 text-primary active-icon" /> },
    { href: "/schemes", label: t('schemes'), icon: <BookMarked className="w-3 h-3 text-primary active-icon" /> },
    { href: "/map", label: t('map'), icon: <MapIcon className="w-3 h-3 text-primary active-icon" /> },
    { href: "/e-learning", label: t('e_learning'), icon: <GraduationCap className="w-3 h-3 text-primary active-icon" /> },
    { href: "/opportunities", label: t('opportunities'), icon: <Briefcase className="w-3 h-3 text-primary active-icon" /> },
    { href: "/inventory", label: t('inventory'), icon: <Box className="w-3 h-3 text-primary active-icon" /> },
    { href: "/events", label: t('events'), icon: <Calendar className="w-3 h-3 text-primary active-icon" /> },
    { href: "/funding", label: t('funding'), icon: <HandHeart className="w-3 h-3 text-primary active-icon" /> },
  ];

  const moreLinks = [
    { href: "/gallery", label: t('gallery'), icon: <ImageIcon className="w-4 h-4 text-primary active-icon" /> },
    { href: "/contributors", label: t('contributors'), icon: <Users className="w-4 h-4 text-primary active-icon" /> },
    { href: "/forum", label: "कम्युनिटी फोरम", icon: <MessageSquare className="w-4 h-4 text-primary active-icon" /> },
    { href: "/success-stories", label: t('success_stories'), icon: <Sparkles className="w-4 h-4 text-primary active-icon" /> },
    { href: "/impact", label: t('impact'), icon: <TrendingUp className="w-4 h-4 text-primary active-icon" /> },
    { href: "/certificates", label: t('certificates'), icon: <Award className="w-4 h-4 text-primary active-icon" /> },
    { href: "/consultation", label: t('consultation'), icon: <Video className="w-4 h-4 text-primary active-icon" /> },
    { href: "/analytics", label: t('analytics'), icon: <BarChart3 className="w-4 h-4 text-primary active-icon" /> },
    { href: "/settings", label: "सेटिंग्स", icon: <Settings className="w-4 h-4 text-primary active-icon" /> },
    { href: "/admin", label: t('admin'), icon: <Lock className="w-4 h-4 text-red-500 active-icon" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-primary/10 bg-[#070707]/95 backdrop-blur-xl shadow-md transition-colors">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-6 overflow-hidden">
          <Link href="/home" className="flex items-center space-x-3 group shrink-0">
            <div className="bg-primary/5 p-3 rounded-2xl group-hover:bg-primary/20 transition-all border-2 border-primary/20 shadow-lg">
              <span className="text-4xl filter drop-shadow-md">🇮🇳</span>
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="text-2xl font-black font-headline tracking-tighter text-white leading-none glow-text uppercase">
                भारत विकास सेतु
              </span>
              <span className="text-[9px] font-black text-secondary uppercase tracking-[0.3em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center space-x-1 ml-4 h-12">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex w-max space-x-4 p-2">
                {primaryLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href} 
                    className="text-white/60 hover:text-primary transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-xl hover:bg-white/5"
                  >
                    {link.icon} {link.label}
                  </Link>
                ))}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="text-white/60 hover:text-primary transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-xl hover:bg-white/5">
                      <MoreHorizontal className="w-3 h-3 text-primary" /> और देखें
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-[#161C21] border-primary/20 text-white w-64 rounded-2xl shadow-2xl p-2">
                    <ScrollArea className="h-[400px]">
                      {moreLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild className="hover:bg-primary/10 rounded-xl m-1 cursor-pointer">
                          <Link href={link.href} className="flex items-center gap-3 w-full p-2 font-black uppercase text-[10px] tracking-widest">
                            {link.icon} {link.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </ScrollArea>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <ScrollBar orientation="horizontal" className="hidden" />
            </ScrollArea>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4 mr-4">
             <Link href="/dashboard" title="Dashboard" className="text-white/40 hover:text-primary transition-all">
                <LayoutDashboard className="h-6 w-6 active-icon" />
             </Link>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="relative cursor-pointer group">
                <Globe className="h-8 w-8 text-primary active-icon" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#161C21] border-primary/20 text-white max-h-[400px] overflow-y-auto w-56 rounded-2xl shadow-2xl p-2">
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

          <div className="relative cursor-pointer hover:scale-110 transition-all">
             <Bell className="h-8 w-8 text-primary active-icon" />
             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-600 rounded-full border-2 border-[#070707] animate-pulse"></span>
          </div>

          <Button asChild className="bg-primary text-black hover:bg-primary/90 font-black px-6 h-14 rounded-2xl shadow-[0_10px_30px_rgba(7,241,214,0.3)] hover:scale-105 transition-all hidden md:flex">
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
