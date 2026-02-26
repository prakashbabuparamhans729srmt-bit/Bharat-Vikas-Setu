import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary/20 p-2 rounded-lg group-hover:bg-primary/30 transition-all">
              <span className="text-3xl active-icon">🇮🇳</span>
            </div>
            <span className="text-2xl font-bold font-headline tracking-tighter text-white flex items-center">
              <span className="ml-2 hidden sm:inline-block glow-text">भारत विकास सेतु</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8 ml-12 text-sm font-medium">
            <Link href="/" className="text-white/70 hover:text-primary hover:glow-text transition-all">होम</Link>
            <Link href="/gallery" className="text-white/70 hover:text-primary hover:glow-text transition-all">गैलरी</Link>
            <Link href="/contributors" className="text-white/70 hover:text-primary hover:glow-text transition-all">योगदानकर्ता</Link>
            <Link href="/about" className="text-white/70 hover:text-primary hover:glow-text transition-all">अबाउट</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative items-center">
            <Search className="absolute left-3 h-4 w-4 text-primary active-icon" />
            <input
              type="search"
              placeholder="खोजें..."
              className="pl-10 h-11 w-64 rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-sm ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:bg-white/10"
            />
          </div>
          <Button asChild variant="default" className="bg-primary text-black hover:bg-primary/90 font-bold px-6 h-11 rounded-xl shadow-[0_0_20px_rgba(7,241,214,0.3)]">
            <Link href="/join" className="flex items-center gap-2">
              <Zap className="h-4 w-4 fill-current" /> जुड़ें
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}