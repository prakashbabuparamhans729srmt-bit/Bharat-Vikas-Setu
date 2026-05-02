
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Briefcase, 
  MapPin, 
  Building2, 
  Users, 
  Zap, 
  Search, 
  TrendingUp, 
  ArrowUpRight,
  Target,
  Sparkles,
  Clock,
  HandHelping,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const JOBS = [
  { id: 1, title: "वरिष्ठ सौर ऊर्जा अनुसंधानकर्ता", org: "NISE - राष्ट्रीय सौर ऊर्जा संस्थान", location: "गुरुग्राम, हरियाणा", type: "Full-time", salary: "₹1.2L - 1.8L", icon: <Zap /> },
  { id: 2, title: "स्मार्ट कृषि वालंटियर", org: "भारत विकास सेतु", location: "रिमोट / फील्ड वर्क", type: "Volunteer", salary: "प्रमाणपत्र + अनुभव", icon: <Users /> },
  { id: 3, title: "डेटा साइंटिस्ट (ग्रामीण विकास)", org: "डिजिटल इंडिया मिशन", location: "नई दिल्ली", type: "Contract", salary: "₹90K - 1.4L", icon: <Target /> },
  { id: 4, title: "एग्रो-टेक्नोलॉजी विशेषज्ञ", org: "कृषि विज्ञान केंद्र", location: "पुणे, महाराष्ट्र", type: "Full-time", salary: "₹85K - 1.2L", icon: <TrendingUp /> },
];

export default function OpportunitiesPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [search, setSearch] = useState('');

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
            <Briefcase className="w-4 h-4 mr-2 active-icon" /> राष्ट्र निर्माण में करियर
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            अवसर <span className="text-primary italic">सेतु</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "अपनी विशेषज्ञता का उपयोग भारत के स्वर्णिम भविष्य के निर्माण में करें।"
          </p>
        </header>

        <div className="max-w-4xl mx-auto mb-20 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-8 h-8" />
          <Input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="पद, संस्था या क्षेत्र खोजें..." 
            className="h-24 pl-20 pr-10 bg-white/5 border-2 border-white/10 rounded-[3rem] text-2xl font-bold focus:border-primary transition-all shadow-[0_0_50px_rgba(7,241,214,0.1)]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Job Listings */}
          <div className="lg:col-span-8 space-y-8">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <Sparkles className="text-primary active-icon w-8 h-8" /> ताजा अवसर
            </h2>
            
            <div className="space-y-6">
              {JOBS.map((job) => (
                <Card key={job.id} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex gap-6">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-center text-primary active-icon">
                        {job.icon}
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{job.title}</h3>
                        <p className="text-white/40 font-bold flex items-center gap-2 italic"><Building2 size={14} className="text-secondary" /> {job.org}</p>
                        <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-white/20 pt-2">
                          <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock size={12} /> {job.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right w-full md:w-auto flex md:flex-col items-center md:items-end justify-between gap-4">
                      <p className="text-2xl font-black text-primary">{job.salary}</p>
                      <Button asChild className="bg-white text-black font-black px-8 h-12 rounded-xl group-hover:bg-primary transition-all gap-2">
                        <Link href="/join">
                          अभी अप्लाई करें <ArrowUpRight size={18} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <HandHelping className="text-primary active-icon w-8 h-8" /> वालंटियर अभियान
              </h3>
              <p className="text-white/60 font-bold italic leading-relaxed mb-8">
                "क्या आप देश के लिए अपना समय देना चाहते हैं? हमारे वालंटियर प्रोग्राम से जुड़ें।"
              </p>
              <Button asChild className="w-full h-16 bg-primary text-black font-black rounded-2xl hover:scale-105 transition-all shadow-xl">
                <Link href="/join">रजिस्टर करें</Link>
              </Button>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6">
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <TrendingUp className="text-secondary active-icon w-8 h-8" /> भर्ती आँकड़े
              </h3>
              <div className="space-y-6">
                {[
                  { label: "सक्रिय वैकेंसी", value: "450+" },
                  { label: "चयनित उम्मीदवार", value: "12K+" },
                  { label: "भागीदार संस्थाएं", value: "85" },
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-white/40 font-bold uppercase tracking-widest text-xs">{stat.label}</span>
                    <span className="text-xl font-black text-white">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
