import Link from 'next/link';
import { Globe, Heart, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-accent text-white border-t border-accent/10 mt-0">
      <div className="container mx-auto px-4 pt-16">
        <div className="py-20 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <h2 className="text-4xl font-bold font-headline flex items-center gap-3 glow-text">
              🇮🇳 भारत विकास सेतु
            </h2>
            <p className="text-white/60 max-w-md text-lg leading-relaxed">
              सबका साथ, सबका विकास, सबका विश्वास। यह मंच भारत के अनगिनत योगदानकर्ताओं को एक साथ लाता है ताकि राष्ट्र को नई ऊंचाइयों पर ले जाया जा सके।
            </p>
            <div className="flex gap-6">
              {['Facebook', 'Twitter', 'YouTube', 'Instagram'].map((social) => (
                <Link key={social} href="#" className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-lg border border-white/5">
                  <span className="sr-only">{social}</span>
                  <Globe className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-8 text-primary text-xl flex items-center gap-2">
              त्वरित लिंक
            </h3>
            <ul className="space-y-4 text-white/70 font-bold">
              <li><Link href="/" className="hover:text-primary transition-all flex items-center gap-2">होम</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-all flex items-center gap-2">गैलरी</Link></li>
              <li><Link href="/contributors" className="hover:text-primary transition-all flex items-center gap-2">योगदानकर्ता</Link></li>
              <li><Link href="/join" className="hover:text-primary transition-all flex items-center gap-2">अपना योगदान जोड़ें</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-all flex items-center gap-2">संपर्क</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-8 text-secondary text-xl flex items-center gap-2">
              संपर्क एवं सपोर्ट
            </h3>
            <ul className="space-y-6 text-white/70 font-bold">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Phone className="h-5 w-5 text-primary" /></div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-white/40">हेल्पलाइन</span>
                  <span>1800-XXX-XXXX</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Mail className="h-5 w-5 text-secondary" /></div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-white/40">ईमेल</span>
                  <span>support@vikassetu.gov.in</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><MapPin className="h-5 w-5 text-muted" /></div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-white/40">पता</span>
                  <span>नई दिल्ली, भारत</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} भारत विकास सेतु. सर्वाधिकार सुरक्षित।</p>
          <p className="flex items-center gap-2 font-black">
            Made with <Heart className="h-4 w-4 text-primary fill-current animate-pulse" /> for Digital India
          </p>
        </div>
      </div>
    </footer>
  );
}