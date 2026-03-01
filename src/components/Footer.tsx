import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, Heart, Phone, Mail, MapPin, Award, ShieldCheck, HelpCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#070707] text-white border-t-4 border-primary/20 relative overflow-hidden mt-0">
      <div className="absolute top-0 left-0 w-full h-1 tiranga-gradient opacity-50"></div>
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 lg:col-span-1 space-y-10">
            <div className="flex items-center gap-4 group">
              <div className="bg-primary/10 p-3 rounded-2xl group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(7,241,214,0.2)] border border-primary/20">
                <span className="text-3xl">🇮🇳</span>
              </div>
              <h2 className="text-4xl font-black font-headline glow-text tracking-tighter text-white">
                भारत विकास सेतु
              </h2>
            </div>
            <p className="text-white/50 text-lg leading-relaxed font-medium italic border-l-4 border-primary pl-6">
              "सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास।" <br /> 
              एक डिजिटल मंच जो राष्ट्र के नायकों को सशक्त बनाता है।
            </p>
            <div className="flex gap-5">
              {['Facebook', 'Twitter', 'YouTube', 'Instagram'].map((social) => (
                <Link key={social} href="#" className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/30 hover:bg-primary hover:text-black transition-all transform hover:-translate-y-2 shadow-2xl border border-white/5 group">
                  <Globe className="w-6 h-6 active-icon" />
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-black font-headline mb-10 text-primary text-2xl flex items-center gap-3">
              <Award className="h-6 w-6 active-icon" /> त्वरित नेविगेशन
            </h3>
            <ul className="space-y-6 text-white/50 font-black text-sm uppercase tracking-widest">
              <li><Link href="/" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> होम</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-2 h-2 rounded-full bg-white/20"></span> डिजिटल गैलरी</Link></li>
              <li><Link href="/contributors" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-2 h-2 rounded-full bg-primary/40"></span> योगदानकर्ता</Link></li>
              <li><Link href="/join" className="hover:text-primary transition-all flex items-center gap-3 group"><span className="w-2 h-2 rounded-full bg-primary"></span> अपना योगदान जोड़ें</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black font-headline mb-10 text-primary/80 text-2xl flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 active-icon" /> सहायता एवं सपोर्ट
            </h3>
            <ul className="space-y-8 text-white/60 font-bold">
              <li className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-primary/20 transition-all border border-white/5 shadow-xl"><Phone className="h-6 w-6 text-primary" /></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-white/30 font-black tracking-widest">24/7 हेल्पलाइन</span>
                  <span className="text-xl font-black text-white">1800-111-2024</span>
                </div>
              </li>
              <li className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-primary/20 transition-all border border-white/5 shadow-xl"><Mail className="h-6 w-6 text-primary" /></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-white/30 font-black tracking-widest">सपोर्ट ईमेल</span>
                  <span className="text-xl font-black text-white">help@vikassetu.in</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden group">
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
             <h3 className="text-2xl font-black font-headline mb-6 flex items-center gap-3 text-white"><HelpCircle className="h-6 w-6 text-primary active-icon" /> क्या सुझाव है?</h3>
             <p className="text-sm text-white/40 mb-8 italic">हम आपके विचारों का स्वागत करते हैं ताकि हम इस सेतु को और बेहतर बना सकें।</p>
             <Button className="w-full bg-primary text-black hover:bg-white transition-all font-black h-14 rounded-2xl shadow-[0_0_20px_rgba(7,241,214,0.3)]">
                फीडबैक दें
             </Button>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-10 text-white/20 text-sm font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} भारत विकास सेतु. सर्वाधिकार सुरक्षित।</p>
          <p className="flex items-center gap-3 font-black text-white/40 bg-white/5 px-8 py-3 rounded-2xl border border-white/5">
            डिजिटल इंडिया के लिए <Heart className="h-5 w-5 text-primary fill-current animate-pulse" /> के साथ निर्मित
          </p>
        </div>
      </div>
    </footer>
  );
}