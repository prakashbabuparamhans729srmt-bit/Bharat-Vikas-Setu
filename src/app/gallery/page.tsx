
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Search, Mic, Image as ImageIcon, Video, Box, Sparkles, Filter, ArrowUpRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

const GALLERY_ITEMS = [
  { id: 1, title: "चंद्रयान मिशन - 3", category: "space", type: "image", url: "https://picsum.photos/seed/space1/800/600", desc: "भारत की अंतरिक्ष शक्ति का प्रतीक।" },
  { id: 2, title: "वंदे भारत एक्सप्रेस", category: "infra", type: "video", url: "https://picsum.photos/seed/train/800/600", desc: "आधुनिक भारत की तेज रफ्तार।" },
  { id: 3, title: "डिजिटल इंडिया रिवॉल्यूशन", category: "tech", type: "image", url: "https://picsum.photos/seed/tech1/800/600", desc: "हर हाथ में डिजिटल शक्ति।" },
  { id: 4, title: "स्मार्ट विलेज प्रोजेक्ट", category: "rural", type: "image", url: "https://picsum.photos/seed/village/800/600", desc: "गाँवों का आधुनिक कायाकल्प।" },
  { id: 5, title: "सौर ऊर्जा पार्क", category: "energy", type: "image", url: "https://picsum.photos/seed/solar/800/600", desc: "स्वच्छ और हरा भरा भविष्य।" },
  { id: 6, title: "आत्मनिर्भर डिफेंस", category: "defense", type: "video", url: "https://picsum.photos/seed/defense/800/600", desc: "स्वदेशी तकनीक से मजबूत सुरक्षा।" },
];

export default function GalleryPage() {
  const router = useRouter();
  const { toast } = useToast();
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
      {/* Hero Header */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 tiranga-gradient"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full mb-6 font-black uppercase tracking-widest animate-pulse">
            <Sparkles className="w-4 h-4 mr-2" /> डिजिटल इंडिया गैलरी
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter mb-8 glow-text">
            भारत की <span className="text-primary italic">विकास गाथा</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-12 italic font-medium border-l-4 border-secondary pl-6">
            "तस्वीरों और वीडियो के माध्यम से देखिए भारत के बदलते स्वरूप की एक भव्य झलक।"
          </p>

          {/* Gallery Search */}
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-6 h-6" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="प्रोजेक्ट या उपलब्धि खोजें..."
              className="w-full h-20 pl-16 pr-20 rounded-[2.5rem] bg-white/5 border-2 border-white/10 focus:border-primary focus:outline-none transition-all text-xl font-bold"
            />
            <button 
              onClick={startVoiceSearch}
              className={`absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'hover:bg-white/10'}`}
            >
              <Mic className="text-primary active-icon w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Gallery Content */}
      <section className="container mx-auto px-4">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <TabsList className="bg-white/5 p-2 rounded-[2rem] border border-white/10 h-auto flex flex-wrap justify-center">
              {["all", "space", "infra", "tech", "rural", "defense"].map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-[1.5rem] px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase text-xs tracking-widest transition-all"
                >
                  {cat === 'all' ? 'सभी' : cat}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex items-center gap-4 text-white/40 font-bold uppercase text-xs">
              <Filter className="text-primary active-icon w-5 h-5" /> फिल्टर उपलब्ध
            </div>
          </div>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {GALLERY_ITEMS.map((item) => (
                <Card key={item.id} className="group glass-card border-white/5 rounded-[3rem] overflow-hidden hover:border-primary/40 transition-all duration-500">
                  <div className="relative h-80 overflow-hidden">
                    <Image 
                      src={item.url} 
                      alt={item.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint="India architecture"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      {item.type === 'video' ? (
                        <div className="bg-red-600 p-3 rounded-2xl shadow-xl"><Video className="w-5 h-5 text-white active-icon" /></div>
                      ) : (
                        <div className="bg-secondary p-3 rounded-2xl shadow-xl"><ImageIcon className="w-5 h-5 text-white active-icon" /></div>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className="bg-white/5 text-white/60 border-none rounded-lg px-3 py-1 uppercase text-[10px] tracking-widest font-black">
                        {item.category}
                      </Badge>
                      <ArrowUpRight className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black font-headline text-white mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-white/40 italic font-medium line-clamp-2">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Load More Button */}
        <div className="mt-20 text-center">
          <button className="px-12 py-6 rounded-3xl bg-white/5 border border-white/10 hover:border-primary hover:bg-primary/5 transition-all font-black text-xl flex items-center gap-4 mx-auto group">
            <Box className="text-primary group-hover:rotate-12 transition-transform active-icon" /> और देखें
          </button>
        </div>
      </section>
    </div>
  );
}
