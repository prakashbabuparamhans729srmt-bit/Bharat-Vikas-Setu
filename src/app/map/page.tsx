
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Map as MapIcon, 
  MapPin, 
  TrendingUp, 
  Users, 
  Activity, 
  Globe, 
  ArrowRight,
  Target,
  Sparkles,
  Search,
  Loader2
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/firebase';

const DISTRICT_DATA = [
  { name: "बेंगलुरु अर्बन", state: "कर्नाटक", progress: 98, contributors: 450, color: "bg-primary" },
  { name: "पुणे", state: "महाराष्ट्र", progress: 95, contributors: 320, color: "bg-secondary" },
  { name: "इंदौर", state: "मध्य प्रदेश", progress: 92, contributors: 210, color: "bg-orange-500" },
  { name: "गांधीनगर", state: "गुजरात", progress: 90, contributors: 180, color: "bg-yellow-400" },
  { name: "नई दिल्ली", state: "दिल्ली", progress: 88, contributors: 560, color: "bg-blue-500" },
  { name: "हैदराबाद", state: "तेलंगाना", progress: 85, contributors: 290, color: "bg-pink-500" },
];

export default function MapPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="flex flex-col lg:flex-row items-center justify-between mb-20 gap-10">
          <div className="text-center lg:text-left space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full font-black uppercase">
              <Globe className="w-4 h-4 mr-2 active-icon" /> राष्ट्रव्यापी प्रगति डैशबोर्ड
            </Badge>
            <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text">
              डिजिटल <span className="text-primary italic">विकास मैप</span>
            </h1>
            <p className="text-2xl text-white/40 italic font-bold max-w-xl">
              "जिले से लेकर राष्ट्र तक - देखिए डिजिटल इंडिया की सफलता की लाइव यात्रा।"
            </p>
          </div>
          
          <div className="w-full max-w-md relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-6 h-6" />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="जिला या राज्य खोजें..." 
              className="w-full h-20 pl-16 pr-6 bg-white/5 border-2 border-white/10 rounded-[2.5rem] text-xl font-bold focus:border-primary transition-all outline-none"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Visual Map Placeholder / List */}
          <div className="lg:col-span-8 space-y-10">
            <Card className="glass-card border-white/5 rounded-[3rem] p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              <h2 className="text-3xl font-black font-headline mb-10 flex items-center gap-4">
                <MapIcon className="text-primary active-icon w-8 h-8" /> सक्रिय विकास क्षेत्र
              </h2>
              
              <div className="space-y-12">
                {DISTRICT_DATA.filter(d => d.name.includes(search)).map((district, idx) => (
                  <div key={idx} className="space-y-4 group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border border-white/5 group-hover:border-primary transition-all`}>
                          <MapPin className="text-primary active-icon" />
                        </div>
                        <div>
                          <p className="text-2xl font-black group-hover:text-primary transition-colors">{district.name}</p>
                          <p className="text-xs font-bold text-white/30 uppercase tracking-widest">{district.state}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-black text-white">{district.progress}%</p>
                        <p className="text-[10px] font-bold text-white/20 uppercase">पूर्णता दर</p>
                      </div>
                    </div>
                    <div className="relative h-4 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`absolute top-0 left-0 h-full ${district.color} transition-all duration-1000 group-hover:brightness-125 shadow-[0_0_20px_rgba(7,241,214,0.3)]`} 
                        style={{ width: `${district.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center gap-6 pt-2">
                      <span className="flex items-center gap-2 text-[10px] font-black text-white/40 uppercase"><Users size={12} className="text-secondary" /> {district.contributors} योगदानकर्ता</span>
                      <span className="flex items-center gap-2 text-[10px] font-black text-white/40 uppercase"><Target size={12} className="text-primary" /> 12 सक्रिय प्रोजेक्ट्स</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Side Stats */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <Activity className="text-primary active-icon w-8 h-8" /> लाइव आँकड़े
              </h3>
              <div className="space-y-8">
                {[
                  { label: "कुल सक्रिय जिले", value: "712", icon: <MapPin /> },
                  { label: "डिजिटल साक्षरता", value: "89.4%", icon: <TrendingUp /> },
                  { label: "कनेक्टेड गाँव", value: "5.4L+", icon: <Globe /> },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all">
                    <div className="text-primary active-icon">{stat.icon}</div>
                    <div>
                      <p className="text-3xl font-black">{stat.value}</p>
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Sparkles className="text-secondary active-icon w-8 h-8" /> अगला जिला?
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "क्या आपका जिला इस लिस्ट में नहीं है? अपने जिले का विकास डेटा यहाँ सबमिट करें।"
              </p>
              <Button asChild className="w-full h-16 bg-secondary text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                <Link href="/impact">
                  डेटा जोड़ें <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
