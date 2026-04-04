
"use client";

import { ContributorCard } from '@/components/ContributorCard';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Mic, Users, Filter, Sparkles, UserPlus } from 'lucide-react';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';

const ALL_CONTRIBUTORS = [
  { id: "1", name: "डॉ. राजेश कुमार", role: "वरिष्ठ वैज्ञानिक", category: "science", imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400", socials: { youtube: "#", twitter: "#" } },
  { id: "2", name: "नेहा शर्मा", role: "एयरोस्पेस इंजीनियर", category: "tech", imageUrl: "https://picsum.photos/seed/neha-sharma/400/400", socials: { instagram: "#", youtube: "#" } },
  { id: "3", name: "राम सिंह", role: "आधुनिक कृषि क्रांति", category: "agriculture", imageUrl: "https://picsum.photos/seed/farmer-progressive/400/400", socials: { facebook: "#", youtube: "#" } },
  { id: "4", name: "अमित वर्मा", role: "सॉफ्टवेयर इंजीनियर", category: "tech", imageUrl: "https://picsum.photos/seed/4/400/400", socials: { twitter: "#" } },
  { id: "5", name: "डॉ. मीना", role: "ग्रामीण स्वास्थ्य सेवा", category: "health", imageUrl: "https://picsum.photos/seed/5/400/400", socials: { facebook: "#" } },
  { id: "6", name: "सुनील दत्त", role: "शिक्षा सुधारक", category: "education", imageUrl: "https://picsum.photos/seed/6/400/400", socials: { youtube: "#" } },
  { id: "7", name: "प्रिया सेन", role: "लोक कलाकार", category: "art", imageUrl: "https://picsum.photos/seed/7/400/400", socials: { instagram: "#" } },
  { id: "8", name: "विक्रम राठौड़", role: "स्पोर्ट्स कोच", category: "sports", imageUrl: "https://picsum.photos/seed/8/400/400", socials: { twitter: "#" } },
];

function ContributorsContent() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // A to Z Flow Security: Ensure session continuity
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/');
    }
  }, [router]);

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

  const filteredContributors = ALL_CONTRIBUTORS.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      {/* Header Bar */}
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-[60]"></div>

      <section className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
                <Users className="w-4 h-4 mr-2 active-icon" /> राष्ट्र के रत्न
              </Badge>
              <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text">
                हमारे <span className="text-primary italic">योगदानकर्ता</span>
              </h1>
              <p className="text-2xl text-white/40 max-w-xl italic font-bold leading-relaxed border-l-4 border-secondary pl-6">
                "वे नायक जो अपनी विशेषज्ञता से भारत को आत्मनिर्भर बना रहे हैं।"
              </p>
            </div>

            <div className="w-full max-w-xl space-y-8">
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-6 h-6" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="नाम या क्षेत्र से खोजें..." 
                  className="h-20 pl-16 pr-20 bg-white/5 border-2 border-white/10 rounded-[2.5rem] text-xl font-bold focus:border-primary transition-all shadow-2xl"
                />
                <button 
                  onClick={startVoiceSearch}
                  className={`absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'hover:bg-white/10'}`}
                >
                  <Mic className="text-primary active-icon w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {["विज्ञान", "कृषि", "कला", "प्रौद्योगिकी", "शिक्षा", "खेल"].map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => setSearchQuery(cat)}
                    className={`px-6 py-2 rounded-full border border-white/10 hover:border-primary text-xs font-black uppercase transition-all hover:bg-primary/5 ${searchQuery === cat ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contributors Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredContributors.map((item) => (
            <ContributorCard key={item.id} {...item} />
          ))}
        </div>

        {/* Empty State */}
        {filteredContributors.length === 0 && (
          <div className="py-32 text-center">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 animate-float">
              <Search className="w-10 h-10 text-white/20" />
            </div>
            <h3 className="text-3xl font-black font-headline text-white mb-4">कोई परिणाम नहीं मिला</h3>
            <p className="text-white/40 italic">कृपया कुछ और खोजें या स्पेलिंग चेक करें।</p>
          </div>
        )}
      </section>

      {/* Call to Action Banner */}
      <section className="container mx-auto px-4 mt-24">
        <div className="bg-primary/5 border-2 border-primary/20 p-12 md:p-20 rounded-[4rem] relative overflow-hidden text-center group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -mr-64 -mt-64 group-hover:bg-primary/20 transition-all"></div>
          <Badge className="bg-primary text-black font-black px-6 py-2 rounded-xl mb-8 shadow-lg">
            <Sparkles className="w-4 h-4 mr-2" /> अवसर
          </Badge>
          <h2 className="text-5xl md:text-7xl font-black font-headline text-white mb-10 glow-text tracking-tighter leading-none">
            क्या आप भी <span className="text-primary">योगदान</span> देना चाहते हैं?
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-12 italic font-bold">
            आज ही अपना रजिस्ट्रेशन करें और राष्ट्र निर्माण की इस डिजिटल यात्रा का हिस्सा बनें।
          </p>
          <Link 
            href="/join" 
            className="inline-flex items-center gap-4 bg-primary text-black hover:bg-primary/90 px-16 h-20 rounded-[2rem] font-black text-2xl transition-all hover:scale-105 shadow-[0_20px_50px_rgba(7,241,214,0.3)]"
          >
            <UserPlus className="w-8 h-8 fill-current" /> अभी जुड़ें
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function ContributorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black">लोड हो रहा है...</div>}>
      <ContributorsContent />
    </Suspense>
  );
}
