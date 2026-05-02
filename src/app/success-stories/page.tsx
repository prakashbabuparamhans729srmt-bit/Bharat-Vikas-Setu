
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Award, 
  Target, 
  Zap, 
  Sparkles, 
  Globe, 
  Activity,
  CheckCircle2,
  ArrowUpRight,
  Loader2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';
import { useUser } from '@/firebase';

const IMPACT_DATA = [
  { name: 'डिजिटल शिक्षा', value: 85, color: '#07F1D6' },
  { name: 'कृषि तकनीक', value: 70, color: '#138808' },
  { name: 'सौर ऊर्जा', value: 92, color: '#FF9933' },
  { name: 'ग्रामीण स्वास्थ्य', value: 65, color: '#FFFFFF' },
];

const STORIES = [
  { id: 1, title: "गाँव का गौरव: डिजिटल लाइब्रेरी", desc: "मध्य प्रदेश के एक छोटे से गाँव में पहली डिजिटल लाइब्रेरी की स्थापना जिसने 500+ बच्चों का भविष्य बदला।", img: "https://picsum.photos/seed/edu/800/400" },
  { id: 2, title: "किसान क्रांति: स्मार्ट सिंचाई", desc: "सोलर पंप तकनीक से 200 एकड़ बंजर जमीन को उपजाऊ बनाकर किसानों की आय दोगुनी हुई।", img: "https://picsum.photos/seed/farm/800/400" },
];

export default function SuccessStoriesPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // A to Z Flow Security: Connected to Firebase identity
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <Award className="w-4 h-4 mr-2 active-icon" /> राष्ट्र के बदलते चेहरे
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            सफलता की <span className="text-primary italic">गाथा</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "इन्फोग्राफिक्स और कहानियों के माध्यम से देखिए भारत की प्रगति का जीवंत प्रमाण।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Infographics Section */}
          <div className="lg:col-span-5 space-y-10">
            <Card className="glass-card border-white/5 rounded-[3rem] p-10 h-full relative overflow-hidden">
              <h2 className="text-3xl font-black font-headline mb-10 flex items-center gap-4">
                <Activity className="text-primary active-icon w-8 h-8" /> इम्पैक्ट इन्फोग्राफिक
              </h2>
              <div className="h-[400px] w-full mb-10">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={IMPACT_DATA} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#ffffff40" fontSize={12} width={100} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#161C21', borderRadius: '15px', border: 'none' }} />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={30}>
                      {IMPACT_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-6">
                <p className="text-white/40 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                  <Zap className="text-primary" /> प्रमुख उपलब्धियां:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                    <p className="text-3xl font-black text-primary">500+</p>
                    <p className="text-[10px] text-white/20 uppercase font-bold">गाँव डिजिटल हुए</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                    <p className="text-3xl font-black text-secondary">1.2M</p>
                    <p className="text-[10px] text-white/20 uppercase font-bold">लाभार्थी नागरिक</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Success Stories Grid */}
          <div className="lg:col-span-7 space-y-10">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <Sparkles className="text-primary active-icon w-8 h-8" /> प्रेरणादायक कहानियाँ
            </h2>
            
            <div className="space-y-10">
              {STORIES.map((story) => (
                <Card key={story.id} className="glass-card border-white/5 rounded-[3rem] overflow-hidden group hover:border-primary/40 transition-all duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-5 relative h-64 md:h-auto overflow-hidden">
                      <Image 
                        src={story.img} 
                        alt={story.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint="India village development"
                      />
                    </div>
                    <div className="md:col-span-7 p-10 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-6">
                        <Badge className="bg-secondary/20 text-secondary border-none rounded-lg px-3 py-1 uppercase text-[10px] tracking-widest font-black">
                          सफलता की गाथा
                        </Badge>
                        <CheckCircle2 className="text-primary active-icon" />
                      </div>
                      <h3 className="text-3xl font-black font-headline text-white mb-4 group-hover:text-primary transition-colors">{story.title}</h3>
                      <p className="text-white/40 italic font-medium mb-8 leading-relaxed">"{story.desc}"</p>
                      <button className="text-primary font-black flex items-center gap-3 hover:translate-x-2 transition-transform">
                        पूरी कहानी पढ़ें <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
