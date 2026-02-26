import { StatsBanner } from './StatsBanner';
import Link from 'next/link';
import { Globe, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-20">
      <div className="container mx-auto px-4 pt-16">
        <StatsBanner />
        <div className="py-20 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <h2 className="text-3xl font-bold font-headline text-white flex items-center gap-3 glow-text">
              🇮🇳 भारत विकास सेतु
            </h2>
            <p className="text-white/40 max-w-sm text-lg leading-relaxed">
              सबका साथ, सबका विकास, सबका विश्वास। यह मंच भारत के अनगिनत योगदानकर्ताओं को एक साथ लाता है ताकि राष्ट्र को नई ऊंचाइयों पर ले जाया जा सके।
            </p>
            <div className="flex gap-6">
              {['Facebook', 'Twitter', 'YouTube', 'Instagram'].map((social) => (
                <Link key={social} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-black transition-all transform hover:-translate-y-1 shadow-lg border border-white/5">
                  <span className="sr-only">{social}</span>
                  <Globe className="w-5 h-5 active-icon" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-6 text-white text-xl flex items-center gap-2">
              त्वरित लिंक
            </h3>
            <ul className="space-y-4 text-white/50">
              <li><Link href="/" className="hover:text-primary transition-all flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full"></div> होम</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-all flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full"></div> गैलरी</Link></li>
              <li><Link href="/contributors" className="hover:text-primary transition-all flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full"></div> योगदानकर्ता</Link></li>
              <li><Link href="/join" className="hover:text-primary transition-all flex items-center gap-2"><div className="w-1 h-1 bg-primary rounded-full"></div> अपना योगदान जोड़ें</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-6 text-white text-xl flex items-center gap-2">
              संपर्क
            </h3>
            <ul className="space-y-4 text-white/50">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">●</span>
                <span>हेल्पलाइन: 1800-XXX-XXXX</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">●</span>
                <span>support@vikassetu.gov.in</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">●</span>
                <span>नई दिल्ली, भारत</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-white/30 text-sm">
          <p>© {new Date().getFullYear()} भारत विकास सेतु. सर्वाधिकार सुरक्षित।</p>
          <p className="flex items-center gap-2">
            Made with <Heart className="h-4 w-4 text-accent fill-current animate-pulse" /> for Digital India
          </p>
        </div>
      </div>
    </footer>
  );
}