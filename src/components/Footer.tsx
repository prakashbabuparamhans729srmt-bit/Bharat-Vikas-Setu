
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Heart, Phone, Mail, MapPin, Award, ShieldCheck, HelpCircle } from 'lucide-react';

/**
 * Universal Connectivity: Footer
 * Ensures constant A to Z links for navigation support.
 */
export function Footer() {
  return (
    <footer className="bg-white text-accent border-t-8 border-primary/10 relative overflow-hidden mt-0">
      <div className="absolute top-0 left-0 w-full h-2 tiranga-gradient"></div>
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 lg:col-span-1 space-y-10">
            <div className="flex items-center gap-4 group">
              <div className="bg-primary/5 p-3 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg border border-primary/10">
                <span className="text-3xl">🇮🇳</span>
              </div>
              <h2 className="text-4xl font-black font-headline glow-text tracking-tighter text-accent">
                भारत विकास सेतु
              </h2>
            </div>
            <p className="text-accent/60 text-lg leading-relaxed font-bold italic border-l-8 border-secondary pl-6">
              "सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास।" <br /> 
              एक डिजिटल मंच जो राष्ट्र के नायकों को सशक्त बनाता है।
            </p>
            <div className="flex gap-5">
              {[
                { icon: <Globe />, label: 'Web', href: '/home' },
                { icon: <Award />, label: 'Achievements', href: '/certificates' },
                { icon: <ShieldCheck />, label: 'Security', href: '/settings' },
              ].map((social, i) => (
                <Link key={i} href={social.href} className="w-14 h-14 rounded-2xl bg-accent/5 flex items-center justify-center text-accent/30 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2 shadow-sm border border-accent/5 group">
                  <span className="active-icon">{social.icon}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-black font-headline mb-10 text-secondary text-2xl flex items-center gap-3">
              <Award className="h-6 w-6 active-icon" /> त्वरित नेविगेशन
            </h3>
            <ul className="space-y-6 text-accent/50 font-black text-sm uppercase tracking-widest">
              <li><Link href="/home" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-primary animate-pulse"></span> होम</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-accent/10"></span> डिजिटल गैलरी</Link></li>
              <li><Link href="/contributors" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-secondary/40"></span> योगदानकर्ता</Link></li>
              <li><Link href="/join" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-secondary"></span> अपना योगदान जोड़ें</Link></li>
              <li><Link href="/schemes" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-orange-400"></span> सरकारी योजनाएं</Link></li>
              <li><Link href="/success-stories" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-3 h-3 rounded-full bg-blue-400"></span> सफलता गाथा</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black font-headline mb-10 text-accent/80 text-2xl flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 active-icon" /> सहायता एवं सपोर्ट
            </h3>
            <ul className="space-y-8 text-accent/60 font-black uppercase text-xs tracking-widest">
              <li className="flex items-start gap-6 group">
                <div className="p-4 bg-accent/5 rounded-2xl group-hover:bg-primary/20 transition-all border border-accent/5 shadow-md"><Phone className="h-6 w-6 text-primary" /></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-accent/30 font-black tracking-widest">24/7 हेल्पलाइन</span>
                  <span className="text-xl font-black text-accent mt-1">1800-111-2024</span>
                </div>
              </li>
              <li className="flex items-start gap-6 group">
                <div className="p-4 bg-accent/5 rounded-2xl group-hover:bg-primary/20 transition-all border border-accent/5 shadow-md"><Mail className="h-6 w-6 text-primary" /></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-accent/30 font-black tracking-widest">सपोर्ट ईमेल</span>
                  <span className="text-xl font-black text-accent mt-1">help@vikassetu.in</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-accent/5 p-10 rounded-[3rem] border-2 border-accent/5 shadow-inner relative overflow-hidden group">
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
             <h3 className="text-2xl font-black font-headline mb-6 flex items-center gap-3 text-accent"><HelpCircle className="h-6 w-6 text-primary active-icon" /> क्या सुझाव है?</h3>
             <p className="text-sm text-accent/40 mb-8 italic font-bold">हम आपके विचारों का स्वागत करते हैं ताकि हम इस सेतु को और बेहतर बना सकें।</p>
             <Button asChild className="w-full bg-accent text-white hover:bg-primary transition-all font-black h-14 rounded-2xl shadow-xl">
                <Link href="/impact">फीडबैक दें</Link>
             </Button>
          </div>
        </div>
        
        <div className="border-t border-accent/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-10 text-accent/30 text-sm font-black uppercase tracking-widest">
          <div className="flex flex-wrap gap-8">
            <p>© {new Date().getFullYear()} भारत विकास सेतु. सर्वाधिकार सुरक्षित।</p>
            <Link href="/admin" className="hover:text-primary transition-colors">एडमिन कंट्रोल</Link>
            <Link href="/settings" className="hover:text-primary transition-colors">सेटिंग्स</Link>
          </div>
          <p className="flex items-center gap-3 font-black text-accent/40 bg-accent/5 px-8 py-3 rounded-2xl border border-border">
            डिजिटल इंडिया के लिए <Heart className="h-5 w-5 text-primary fill-current animate-pulse" /> के साथ निर्मित
          </p>
        </div>
      </div>
    </footer>
  );
}
