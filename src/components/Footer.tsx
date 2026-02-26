import { StatsBanner } from './StatsBanner';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container mx-auto px-4 pt-12">
        <StatsBanner />
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold font-headline text-navy mb-4 flex items-center gap-2">
              🇮🇳 भारत विकास सेतु
            </h2>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              सबका साथ, सबका विकास, सबका विश्वास। यह मंच भारत के अनगिनत योगदानकर्ताओं को एक साथ लाता है।
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'YouTube', 'Instagram'].map((social) => (
                <Link key={social} href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-navy hover:bg-primary hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current mask-social opacity-80" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-4">त्वरित लिंक</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">होम</Link></li>
              <li><Link href="/gallery" className="hover:text-primary">गैलरी</Link></li>
              <li><Link href="/contributors" className="hover:text-primary">योगदानकर्ता</Link></li>
              <li><Link href="/join" className="hover:text-primary">अपना योगदान जोड़ें</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-4">संपर्क</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>हेल्पलाइन: 1800-XXX-XXXX</li>
              <li>ईमेल: support@vikassetu.gov.in</li>
              <li>नई दिल्ली, भारत</li>
            </ul>
          </div>
        </div>
        <div className="border-t py-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} भारत विकास सेतु. सर्वाधिकार सुरक्षित।</p>
        </div>
      </div>
    </footer>
  );
}