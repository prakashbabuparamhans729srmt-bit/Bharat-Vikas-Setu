import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Zap, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-white/90 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-all border border-primary/20">
              <span className="text-3xl">🇮🇳</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-headline tracking-tighter text-accent leading-none">
                भारत विकास सेतु
              </span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest mt-1">
                Sabka Saath, Sabka Vikas
              </span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center space-x-8 ml-12 text-sm font-bold">
            <Link href="/" className="text-accent/70 hover:text-primary transition-all">होम</Link>
            <Link href="/gallery" className="text-accent/70 hover:text-primary transition-all">गैलरी</Link>
            <Link href="/contributors" className="text-accent/70 hover:text-primary transition-all">योगदानकर्ता</Link>
            <Link href="/about" className="text-accent/70 hover:text-primary transition-all">अबाउट</Link>
            <Link href="/contact" className="text-accent/70 hover:text-primary transition-all">कॉन्टैक्ट</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative items-center">
            <Search className="absolute left-3 h-4 w-4 text-accent active-icon" />
            <input
              type="search"
              placeholder="खोजें..."
              className="pl-10 h-11 w-64 rounded-xl border border-accent/10 bg-accent/5 px-3 py-1 text-sm ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
          <Button asChild variant="default" className="bg-accent text-white hover:bg-accent/90 font-bold px-6 h-11 rounded-xl shadow-lg">
            <Link href="/join" className="flex items-center gap-2">
              <Zap className="h-4 w-4 fill-current text-muted" /> जुड़ें
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden text-accent">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}