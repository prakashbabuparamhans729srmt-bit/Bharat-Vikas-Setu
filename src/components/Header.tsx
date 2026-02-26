import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold font-headline tracking-tighter text-navy flex items-center">
              🇮🇳 <span className="ml-2 hidden sm:inline-block">भारत विकास सेतु</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 ml-8 text-sm font-medium">
            <Link href="/" className="hover:text-primary transition-colors">होम</Link>
            <Link href="/gallery" className="hover:text-primary transition-colors">गैलरी</Link>
            <Link href="/contributors" className="hover:text-primary transition-colors">योगदानकर्ता</Link>
            <Link href="/about" className="hover:text-primary transition-colors">अबाउट</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative items-center">
            <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="खोजें योगदानकर्ता..."
              className="pl-8 h-9 w-64 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button asChild variant="default" className="bg-primary hover:bg-primary/90">
            <Link href="/join">जुड़ें</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}