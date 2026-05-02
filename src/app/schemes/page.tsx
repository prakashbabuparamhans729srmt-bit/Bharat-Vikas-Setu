
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Mic, 
  BookOpen, 
  Zap, 
  Filter, 
  ArrowUpRight, 
  Sparkles, 
  Info,
  ShieldCheck,
  Landmark,
  GraduationCap,
  Sprout,
  Stethoscope,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

const SCHEMES = [
  { id: 1, title: "प्रधानमंत्री किसान सम्मान निधि", category: "कृषि", desc: "किसानों को प्रति वर्ष ₹6000 की आर्थिक सहायता।", benefit: "वित्तीय सहायता", icon: <Sprout /> },
  { id: 2, title: "डिजिटल इंडिया स्कॉलरशिप", category: "शिक्षा", desc: "तकनीकी शिक्षा के लिए मेधावी छात्रों को छात्रवृत्ति।", benefit: "शिक्षा निधि", icon: <GraduationCap /> },
  { id: 3, title: "आयुष्मान भारत योजना", category: "स्वास्थ्य", desc: "₹5 लाख तक का मुफ्त स्वास्थ्य बीमा कवरेज।", benefit: "मुफ्त इलाज", icon: <Stethoscope /> },
  { id: 4, title: "मुद्रा लोन योजना", category: "व्यवसाय", desc: "छोटे व्यवसायों के लिए बिना गारंटी के ऋण की सुविधा।", benefit: "बिना गारंटी लोन", icon: <Landmark /> },
  { id: 5, title: "सोलर पंप सब्सिडी योजना", category: "ऊर्जा", desc: "खेतों में सोलर पंप लगाने के लिए 90% तक सब्सिडी।", benefit: "सब्सिडी", icon: <Zap /> },
];

export default function SchemesPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // A to Z Flow Security: Connected to Firebase identity
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const startVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "आपका ब्राउज़र वॉयस सर्च सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.start();
    setIsListening(true);
    recognition.onresult = (event: any) => {
      setSearchQuery(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <ShieldCheck className="w-4 h-4 mr-2 active-icon" /> सरकारी लोक कल्याणकारी योजनाएं
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            योजना <span className="text-primary italic">सर्च इंजन</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "अपनी पात्रता के अनुसार सही सरकारी योजना खोजें और लाभ उठाएं।"
          </p>
        </header>

        <div className="max-w-4xl mx-auto mb-20 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-8 h-8" />
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="योजना का नाम या कीवर्ड खोजें..." 
            className="h-24 pl-20 pr-24 bg-white/5 border-2 border-white/10 rounded-[3rem] text-2xl font-bold focus:border-primary transition-all shadow-[0_0_50px_rgba(7,241,214,0.1)]"
          />
          <button 
            onClick={startVoiceSearch}
            className={`absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'hover:bg-white/10'}`}
          >
            <Mic className="text-primary active-icon w-8 h-8" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SCHEMES.filter(s => s.title.includes(searchQuery) || s.category.includes(searchQuery)).map((scheme) => (
            <Card key={scheme.id} className="glass-card border-white/5 rounded-[3rem] overflow-hidden group hover:border-primary/40 transition-all duration-500">
              <CardHeader className="p-10 pb-4">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary active-icon">
                    {scheme.icon}
                  </div>
                  <Badge className="bg-secondary/20 text-secondary border-none uppercase font-black tracking-widest text-[10px]">
                    {scheme.category}
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-black font-headline group-hover:text-primary transition-colors leading-tight">
                  {scheme.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 pt-0 space-y-8">
                <p className="text-white/50 font-medium italic">"{scheme.desc}"</p>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                  <span className="text-xs font-bold text-white/30 uppercase">मुख्य लाभ:</span>
                  <span className="text-sm font-black text-primary uppercase tracking-tighter">{scheme.benefit}</span>
                </div>
                <Button className="w-full h-14 bg-white text-black font-black rounded-2xl group-hover:bg-primary transition-all gap-3">
                  विवरण देखें <ArrowUpRight className="w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-24 p-12 bg-primary/5 border-2 border-primary/20 rounded-[4rem] flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-3xl font-black font-headline flex items-center gap-4">
              <Sparkles className="text-primary active-icon" /> AI पात्रता चेक
            </h3>
            <p className="text-white/50 text-lg max-w-xl font-medium">
              "हमारी AI प्रणाली आपकी प्रोफाइल के आधार पर सबसे उपयुक्त योजनाओं का सुझाव दे सकती है।"
            </p>
          </div>
          <Button className="h-20 px-12 bg-primary text-black font-black text-2xl rounded-3xl shadow-2xl hover:scale-105 transition-all">
            प्रोफाइल चेक करें
          </Button>
        </div>
      </div>
    </div>
  );
}
