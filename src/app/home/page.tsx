
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users, Sparkles, Globe, Send, UserCheck, BookOpen, Share2, Mic, Activity, ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/context/LanguageContext';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const FEATURED = [
  { id: "1", name: "डॉ. राजेश कुमार", role: "वरिष्ठ वैज्ञानिक", category: "विज्ञान", imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400", socials: { youtube: "#", twitter: "#", facebook: "#" } },
  { id: "2", name: "नेहा शर्मा", role: "एयरोस्पेस इंजीनियर", category: "प्रौद्योगिकी", imageUrl: "https://picsum.photos/seed/neha-sharma/400/400", socials: { instagram: "#", youtube: "#", twitter: "#" } },
  { id: "3", name: "राम सिंह", role: "आधुनिक कृषि क्रांति", category: "कृषि", imageUrl: "https://picsum.photos/seed/farmer-progressive/400/400", socials: { facebook: "#", youtube: "#", instagram: "#" } }
];

const GRID_CONTRIBUTORS = [
  { id: "4", name: "अमित वर्मा", role: "सॉफ्टवेयर इंजीनियर", category: "tech", imageUrl: "https://picsum.photos/seed/4/400/400", socials: { twitter: "#", youtube: "#" } },
  { id: "5", name: "डॉ. मीना", role: "ग्रामीण स्वास्थ्य सेवा", category: "health", imageUrl: "https://picsum.photos/seed/5/400/400", socials: { facebook: "#", twitter: "#" } },
  { id: "6", name: "सुनील दत्त", role: "शिक्षा सुधारक", category: "education", imageUrl: "https://picsum.photos/seed/6/400/400", socials: { youtube: "#", facebook: "#" } },
  { id: "7", name: "प्रिया सेन", role: "लोक कलाकार", category: "art", imageUrl: "https://picsum.photos/seed/7/400/400", socials: { instagram: "#", youtube: "#" } },
];

export default function Home() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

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
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
      toast({ title: "पहचाना गया:", description: transcript });
    };
    recognition.onerror = () => setIsListening(false);
  };

  return (
    <div className="flex flex-col gap-0 pb-12 bg-[#070707]">
      {/* 30% Hero Section + Search */}
      <section className="relative w-full overflow-hidden pt-12 pb-24 border-b-8 border-white/5">
        <div className="absolute top-0 left-0 w-full h-3 tiranga-gradient"></div>
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-10">
          <div className="z-10 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-black tracking-widest uppercase shadow-sm">
              <Sparkles className="h-4 w-4 mr-2 active-icon" /> {t('tagline')} 🇮🇳
            </div>
            <h1 className="text-5xl md:text-8xl font-bold font-headline tracking-tighter text-white leading-none glow-text">
              {t('hero_title')} <br />
              <span className="text-primary italic">{t('hero_subtitle')}</span>
            </h1>
            <p className="text-2xl text-white/50 max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold italic">
              {t('hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
              <div className="relative flex-1 max-w-md group">
                <Search className="absolute left-4 top-4 h-6 w-6 text-primary active-icon group-focus-within:text-primary" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search_placeholder')} 
                  className="w-full h-16 pl-14 pr-14 rounded-3xl border-2 border-white/10 bg-white/5 shadow-xl focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none transition-all text-white placeholder:text-white/20 text-lg font-bold"
                />
                <button onClick={startVoiceSearch} className={`absolute right-4 top-4 p-1 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse text-white' : 'text-primary hover:bg-primary/10'}`}>
                  <Mic size={24} className="active-icon" />
                </button>
              </div>
              <Button asChild size="lg" className="rounded-3xl bg-primary text-black hover:bg-primary/90 font-black h-16 px-12 shadow-2xl flex items-center gap-3">
                <Link href="/contributors">
                  <Filter className="h-6 w-6 active-icon text-black" /> {t('filter_btn')}
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block h-[550px]">
             <div className="relative h-full w-full overflow-hidden rounded-[4rem] border-8 border-white/5 shadow-[0_0_60px_rgba(7,241,214,0.15)] group">
                <Image 
                    src="https://picsum.photos/seed/india-digital/1200/800"
                    alt="Bharat Vikas"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    priority
                    data-ai-hint="India development"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent"></div>
             </div>
             
             <div className="absolute -bottom-10 -left-10 glass-card p-10 rounded-[3rem] shadow-2xl flex items-center gap-6 border-l-[12px] border-primary animate-float">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center neon-border-primary">
                  <TrendingUp className="text-primary active-icon w-10 h-10" />
                </div>
                <div>
                  <div className="text-4xl font-black text-white tracking-tighter">12,890+</div>
                  <div className="text-xs text-white/40 font-black uppercase tracking-[0.2em]">{t('stats_videos')}</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* National Pulse / Statistics Quick View */}
      <section className="bg-[#070707] py-12 border-b-2 border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: t('stats_contributors'), val: "5,234", icon: <Users className="text-primary" /> },
              { label: t('stats_videos'), val: "12,890", icon: <Activity className="text-secondary" /> },
              { label: t('stats_fields'), val: "45", icon: <Zap className="text-yellow-400" /> },
              { label: "जिलें", val: "700+", icon: <Globe className="text-blue-400" /> },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center p-6 cyber-glow-box rounded-3xl group hover:border-primary/40 transition-all">
                <div className="p-3 bg-white/5 rounded-2xl mb-4 active-icon group-hover:scale-110 transition-transform">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-1">{stat.val}</div>
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest text-center">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 25% Featured Contributors */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-20 space-y-6">
          <div className="flex items-center justify-center gap-3 text-primary font-black">
            <Award className="h-10 w-10 active-icon" />
            <span className="uppercase tracking-[0.5em] text-sm md:text-base">{t('featured_badge')}</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-headline text-white tracking-tight glow-text">{t('featured_title')}</h2>
          <div className="w-32 h-2 bg-primary/20 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURED.map((item) => (
            <ContributorCard key={item.id} {...item} featured />
          ))}
        </div>
      </section>

      {/* 15% Category Wise Filter & Grid */}
      <section className="bg-white/5 py-24 border-y-4 border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-10">
             <div className="space-y-2 text-center lg:text-left">
                <h2 className="text-4xl font-bold font-headline text-white flex items-center justify-center lg:justify-start gap-4">
                  <Filter className="h-10 w-10 text-primary active-icon" /> {t('categories_title')}
                </h2>
                <p className="text-white/30 font-bold ml-0 lg:ml-14 uppercase tracking-widest text-xs">{t('categories_desc')}</p>
             </div>
             <Tabs defaultValue="all" className="w-full max-w-5xl">
                <TabsList className="flex flex-wrap h-auto bg-[#070707] p-3 gap-3 rounded-3xl border-2 border-white/5 shadow-inner">
                  {["all", "science", "tech", "art", "sports", "agriculture", "education"].map((cat) => (
                    <TabsTrigger 
                      key={cat} 
                      value={cat}
                      className="rounded-2xl px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black transition-all capitalize font-black text-white/40 hover:text-white shadow-sm text-sm"
                    >
                      {cat === 'all' ? 'सभी क्षेत्र' : cat}
                    </TabsTrigger>
                  ))}
                </TabsList>
             </Tabs>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {GRID_CONTRIBUTORS.map((item) => (
              <ContributorCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 20% Social Feed / Activity + Add Contribution Form */}
      <section className="container mx-auto px-4 py-28 grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
        <div className="lg:col-span-7 space-y-12">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b-8 border-secondary pb-8 gap-6">
             <h2 className="text-5xl font-bold font-headline text-white flex items-center gap-5 glow-text">
               <Share2 className="h-12 w-12 text-secondary active-icon" /> 📸 {t('social_feed_title')}
             </h2>
             <Link href="/gallery" className="bg-secondary/10 text-secondary px-6 py-2 rounded-xl font-black hover:bg-secondary hover:text-white transition-all flex items-center gap-2 text-sm uppercase tracking-widest">
               EXPLORE <Globe className="h-4 w-4" />
             </Link>
          </div>
          <SocialFeed />
        </div>
        
        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-12">
          <Card className="border-[6px] border-primary/20 bg-white/5 rounded-[4rem] shadow-2xl overflow-hidden neon-border-primary">
             <div className="h-4 tiranga-gradient"></div>
             <CardHeader className="p-10">
                <CardTitle className="text-3xl font-headline text-white flex items-center gap-4 glow-text">
                  <UserCheck className="h-8 w-8 text-primary active-icon" /> {t('add_contribution')}
                </CardTitle>
                <CardDescription className="text-white/40 font-bold text-lg mt-2 italic">भारत के गौरव बनें, अपनी विशेषज्ञता साझा करें।</CardDescription>
             </CardHeader>
             <CardContent className="p-10 pt-0 space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <Label className="font-black text-white flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> आपका नाम</Label>
                    <Input placeholder="जैसे: डॉ. राजेश कुमार" className="rounded-2xl bg-white/5 border-none h-16 text-lg font-bold placeholder:text-white/10 text-white" />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black text-white flex items-center gap-2"><Filter className="h-4 w-4 text-primary" /> क्षेत्र / श्रेणी</Label>
                    <Input placeholder="जैसे: कृषि, विज्ञान" className="rounded-2xl bg-white/5 border-none h-16 text-lg font-bold placeholder:text-white/10 text-white" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-white/20">यूट्यूब लिंक</Label>
                    <Input placeholder="URL यहाँ डालें" className="rounded-xl bg-white/5 border-none h-12 text-sm text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-white/20">फेसबुक लिंक</Label>
                    <Input placeholder="URL यहाँ डालें" className="rounded-xl bg-white/5 border-none h-12 text-sm text-white" />
                  </div>
                </div>
                <div className="pt-4">
                  <Button asChild className="w-full h-20 rounded-[2rem] bg-secondary text-white font-black text-2xl gap-4 shadow-[0_20px_50px_rgba(19,136,8,0.3)] hover:bg-secondary/90 transition-all hover:scale-105">
                     <Link href="/join">
                        <Send className="h-8 w-8 fill-current" /> ✅ {t('submit_btn')}
                     </Link>
                  </Button>
                </div>
                <p className="text-xs text-center text-white/20 italic font-bold">* जानकारी सबमिट करके आप राष्ट्र-निर्माण की नीतियों से सहमत होते हैं।</p>
             </CardContent>
          </Card>

          <div className="bg-primary/5 p-12 rounded-[4rem] border-4 border-primary/10 relative overflow-hidden group shadow-[0_40px_80px_rgba(7,241,214,0.1)]">
             <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-primary/40 transition-all"></div>
             <h3 className="text-3xl font-bold font-headline mb-6 text-white relative z-10 leading-tight">क्या आप 'वर्किंग ब्लॉग' शुरू करना चाहते हैं?</h3>
             <p className="text-white/50 text-lg mb-10 leading-relaxed relative z-10 italic">
               अपने दैनिक शोध और विकास कार्यों को लाइव साझा करें और लाखों लोगों को प्रेरित करें।
             </p>
             <Button variant="default" className="w-full h-16 rounded-2xl font-black bg-white text-black hover:bg-primary transition-all shadow-xl group/btn flex items-center justify-center gap-3" asChild>
                <Link href="/join">
                  <BookOpen className="h-6 w-6 text-primary group-hover/btn:text-black transition-colors" /> अभी साइन-अप करें
                </Link>
             </Button>
          </div>
        </aside>
      </section>

      {/* Final Call to Action */}
      <section className="relative py-28 bg-[#070707] overflow-hidden border-t-8 border-white/5">
        <div className="absolute top-0 left-0 w-full h-2 tiranga-gradient"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-12">
            <div className="p-8 bg-white/5 rounded-[3rem] border-2 border-primary/20 neon-border-primary">
              <Users className="h-20 w-20 text-primary active-icon" />
            </div>
          </div>
          <h2 className="text-6xl font-bold font-headline text-white mb-8 glow-text tracking-tighter uppercase">हमारी विशाल कम्युनिटी का हिस्सा बनें</h2>
          <p className="text-white/40 max-w-3xl mx-auto mb-16 text-2xl font-semibold leading-relaxed">
            5,234 से अधिक उत्साही भारतीय पहले से ही इस सेतु का उपयोग कर रहे हैं। <br /> क्या आप अगला नाम होंगे?
          </p>
          <Button asChild size="lg" className="bg-primary text-black font-black px-16 h-20 rounded-[2rem] text-2xl hover:scale-110 transition-all shadow-[0_20px_60px_rgba(7,241,214,0.4)]">
            <Link href="/join">
              शामिल हों <ArrowRight className="ml-4 w-8 h-8" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
