
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Zap, Menu, Bell, Globe, Check, Settings } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full border-b-4 border-primary/10 bg-white/95 dark:bg-[#070707]/95 backdrop-blur-xl shadow-md transition-colors">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/home" className="flex items-center space-x-3 group">
            <div className="bg-primary/5 p-3 rounded-2xl group-hover:bg-primary/20 transition-all border-2 border-primary/20 shadow-lg">
              <span className="text-4xl filter drop-shadow-md">🇮🇳</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black font-headline tracking-tighter text-accent dark:text-white leading-none glow-text">
                भारत विकास सेतु
              </span>
              <span className="text-[11px] font-black text-secondary uppercase tracking-[0.3em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>
          <nav className="hidden xl:flex items-center space-x-10 ml-16 text-base font-black uppercase tracking-widest">
            <Link href="/home" className="text-accent/60 dark:text-white/60 hover:text-primary transition-all relative group/nav">
              होम
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-primary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/gallery" className="text-accent/60 dark:text-white/60 hover:text-primary transition-all relative group/nav">
              गैलरी
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-white transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/contributors" className="text-accent/60 dark:text-white/60 hover:text-primary transition-all relative group/nav">
              योगदानकर्ता
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-secondary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/settings" className="text-accent/60 dark:text-white/60 hover:text-primary transition-all flex items-center gap-2">
              <Settings className="h-4 w-4" /> सेटिंग्स
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="relative cursor-pointer group">
                <Globe className="h-8 w-8 text-accent dark:text-primary active-icon" />
                <span className="sr-only">Change Language</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white dark:bg-[#161C21] border-primary/20 text-accent dark:text-white max-h-[400px] overflow-y-auto w-56 rounded-2xl shadow-2xl">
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

          <div className="hidden lg:flex relative items-center group">
            <Search className="absolute left-4 h-5 w-5 text-accent dark:text-primary active-icon group-focus-within:text-primary" />
            <input
              type="search"
              placeholder="सर्च करें..."
              className="pl-12 h-14 w-72 rounded-2xl border-2 border-accent/5 bg-accent/5 dark:bg-white/5 px-3 py-1 text-sm font-bold ring-offset-background transition-all focus:w-96 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10 text-accent dark:text-white"
            />
          </div>
          <div className="relative">
             <Bell className="h-8 w-8 text-accent dark:text-primary active-icon cursor-pointer hover:scale-110" />
             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-600 rounded-full border-2 border-white animate-bounce"></span>
          </div>
          <Button asChild variant="default" className="bg-accent text-white hover:bg-accent/90 font-black px-8 h-14 rounded-2xl shadow-[0_10px_30px_rgba(0,0,128,0.3)] hover:scale-105 transition-all">
            <Link href="/join" className="flex items-center gap-3">
              <Zap className="h-6 w-6 fill-current text-muted active-icon" /> अभी जुड़ें
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="xl:hidden text-accent dark:text-primary">
            <Menu className="h-8 w-8" />
          </Button>
        </div>
      </div>
    </header>
  );
}
