import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Zap, Menu, Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#070707]/90 backdrop-blur-xl shadow-2xl">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-primary/10 p-3 rounded-2xl group-hover:bg-primary/20 transition-all border border-primary/20 shadow-[0_0_15px_rgba(7,241,214,0.2)]">
              <span className="text-4xl filter drop-shadow-lg">🇮🇳</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black font-headline tracking-tighter text-white leading-none glow-text">
                भारत विकास सेतु
              </span>
              <span className="text-[11px] font-black text-primary uppercase tracking-[0.3em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>
          <nav className="hidden xl:flex items-center space-x-10 ml-16 text-xs font-black uppercase tracking-[0.2em]">
            <Link href="/" className="text-white/50 hover:text-primary transition-all relative group/nav">
              होम
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover/nav:w-full shadow-[0_0_8px_#07F1D6]"></span>
            </Link>
            <Link href="/gallery" className="text-white/50 hover:text-primary transition-all relative group/nav">
              गैलरी
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/contributors" className="text-white/50 hover:text-primary transition-all relative group/nav">
              योगदानकर्ता
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/about" className="text-white/50 hover:text-primary transition-all">अबाउट</Link>
            <Link href="/contact" className="text-white/50 hover:text-primary transition-all">संपर्क</Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex relative items-center group">
            <Search className="absolute left-4 h-5 w-5 text-primary active-icon" />
            <input
              type="search"
              placeholder="सर्च करें..."
              className="pl-12 h-14 w-72 rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-sm font-bold text-white transition-all focus:w-96 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 focus:outline-none"
            />
          </div>
          <div className="relative">
             <Bell className="h-8 w-8 text-primary active-icon cursor-pointer" />
             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full border-2 border-[#070707] animate-bounce"></span>
          </div>
          <Button asChild className="bg-primary text-black hover:bg-white font-black px-8 h-14 rounded-2xl shadow-[0_0_20px_rgba(7,241,214,0.3)] transition-all">
            <Link href="/join" className="flex items-center gap-3">
              <Zap className="h-6 w-6 fill-current active-icon text-black" /> अभी जुड़ें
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