import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Zap, Menu, Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-primary/10 bg-white/95 backdrop-blur-xl shadow-md">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-primary/5 p-3 rounded-2xl group-hover:bg-primary/20 transition-all border-2 border-primary/20 shadow-lg">
              <span className="text-4xl filter drop-shadow-md">🇮🇳</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black font-headline tracking-tighter text-accent leading-none glow-text">
                भारत विकास सेतु
              </span>
              <span className="text-[11px] font-black text-secondary uppercase tracking-[0.3em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>
          <nav className="hidden xl:flex items-center space-x-10 ml-16 text-base font-black uppercase tracking-widest">
            <Link href="/" className="text-accent/60 hover:text-primary transition-all relative group/nav">
              होम
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-primary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/gallery" className="text-accent/60 hover:text-primary transition-all relative group/nav">
              गैलरी
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-white transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/contributors" className="text-accent/60 hover:text-primary transition-all relative group/nav">
              योगदानकर्ता
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-secondary transition-all group-hover/nav:w-full"></span>
            </Link>
            <Link href="/about" className="text-accent/60 hover:text-primary transition-all relative group/nav">अबाउट</Link>
            <Link href="/contact" className="text-accent/60 hover:text-primary transition-all relative group/nav">कॉन्टैक्ट</Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex relative items-center group">
            <Search className="absolute left-4 h-5 w-5 text-accent active-icon group-focus-within:text-primary" />
            <input
              type="search"
              placeholder="सर्च करें..."
              className="pl-12 h-14 w-72 rounded-2xl border-2 border-accent/5 bg-accent/5 px-3 py-1 text-sm font-bold ring-offset-background transition-all focus:w-96 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10"
            />
          </div>
          <div className="relative">
             <Bell className="h-8 w-8 text-accent active-icon cursor-pointer hover:scale-110" />
             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
          </div>
          <Button asChild variant="default" className="bg-accent text-white hover:bg-accent/90 font-black px-8 h-14 rounded-2xl shadow-[0_10px_30px_rgba(0,0,128,0.3)] hover:scale-105 transition-all">
            <Link href="/join" className="flex items-center gap-3">
              <Zap className="h-6 w-6 fill-current text-muted active-icon" /> अभी जुड़ें
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="xl:hidden text-accent">
            <Menu className="h-8 w-8" />
          </Button>
        </div>
      </div>
    </header>
  );
}
