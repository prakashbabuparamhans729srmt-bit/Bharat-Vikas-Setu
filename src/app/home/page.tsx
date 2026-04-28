
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users, Sparkles, Globe, Send, UserCheck, Share2, Mic, Activity, Zap, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/context/LanguageContext';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';

/**
 * Home Hub: Centralized Flow Connector
 * Connected: Fetches real-time featured contributors and social pulse.
 */
export default function Home() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // Real-time Featured Contributors
  const featuredQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'contributors'), where('isFeatured', '==', true), limit(3));
  }, [firestore]);
  const { data: featuredData, isLoading: isFeaturedLoading } = useCollection(featuredQuery);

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/contributors?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/contributors');
    }
  };

  const handleCategoryClick = (cat: string) => {
    router.push(`/contributors?q=${encodeURIComponent(cat)}`);
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10" /></div>;

  return (
    <div className="flex flex-col gap-0 pb-12 bg-[#070707] selection:bg-primary selection:text-black">
      {/* Hero & Universal Search Section */}
      <section className="relative w-full overflow-hidden pt-12 pb-24 border-b-8 border-white/5">
        <div className="absolute top-0 left-0 w-full h-3 tiranga-gradient"></div>
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center pt-12">
          <div className="z-10 text-center lg:text-left space-y-10">
            <div className="inline-flex items-center px-8 py-3 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-black tracking-[0.3em] uppercase shadow-[0_0_30px_rgba(7,241,214,0.1)] animate-pulse">
              <Sparkles className="h-5 w-5 mr-3 active-icon" /> {t('tagline')} 🇮🇳
            </div>
            <h1 className="text-6xl md:text-9xl font-bold font-headline tracking-tighter text-white leading-none glow-text">
              {t('hero_title')} <br />
              <span className="text-primary italic">{t('hero_subtitle')}</span>
            </h1>
            <p className="text-3xl text-white/50 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-semibold italic border-l-8 border-secondary pl-8 mb-16">
              {t('hero_desc')}
            </p>
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start pt-8">
              <div className="relative flex-1 max-w-xl group">
                <Search className="absolute left-6 top-6 h-8 w-8 text-primary active-icon" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search_placeholder')} 
                  className="w-full h-20 pl-16 pr-20 rounded-[2rem] border-2 border-white/10 bg-white/5 shadow-2xl focus:border-primary focus:ring-8 focus:ring-primary/5 focus:outline-none transition-all text-white placeholder:text-white/20 text-xl font-black"
                />
                <button type="button" onClick={startVoiceSearch} className={`absolute right-6 top-5 p-2 rounded-full transition-all ${isListening ? 'bg-red-500 animate-pulse text-white' : 'text-primary hover:bg-primary/10'}`}>
                  <Mic size={32} className="active-icon" />
                </button>
              </div>
              <Button type="submit" size="lg" className="rounded-[2rem] bg-primary text-black hover:bg-primary/90 font-black h-20 px-16 shadow-[0_20px_60px_rgba(7,241,214,0.4)] flex items-center gap-4 text-xl active:scale-95 transition-all">
                  <Filter className="h-8 w-8 active-icon text-black" /> {t('filter_btn')}
              </Button>
            </form>
          </div>
          
          <div className="relative hidden lg:block h-[650px]">
             <div className="relative h-full w-full overflow-hidden rounded-[5rem] border-[12px] border-white/5 shadow-[0_0_100px_rgba(7,241,214,0.2)] group cursor-crosshair">
                <Image 
                    src="https://images.unsplash.com/photo-1571214453696-8852eeb35bce?q=80&w=1200"
                    alt="Bharat Vikas"
                    fill
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-125"
                    priority
                    data-ai-hint="India development"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-80"></div>
                <Link href="/gallery" className="absolute top-10 right-10 bg-secondary/20 backdrop-blur-md p-6 rounded-[2.5rem] border border-secondary/30 flex items-center gap-4 animate-bounce-slow hover:bg-secondary/40 transition-all">
                   <Activity className="text-secondary w-8 h-8 animate-pulse" />
                   <span className="text-white font-black text-sm uppercase tracking-widest">Live Updates</span>
                </Link>
             </div>
             
             <div className="absolute -bottom-12 -left-12 glass-card p-12 rounded-[4rem] shadow-2xl flex items-center gap-10 border-l-[15px] border-primary animate-float border-t border-r border-white/10">
                <div className="w-20 h-20 bg-primary/20 rounded-[2rem] flex items-center justify-center neon-border-primary">
                  <TrendingUp className="text-primary active-icon w-12 h-12" />
                </div>
                <div>
                  <div className="text-6xl font-black text-white tracking-tighter">12,890+</div>
                  <div className="text-[10px] text-white/40 font-black uppercase tracking-[0.4em] mt-2">{t('stats_videos')}</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="bg-white/5 py-8 border-b-2 border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
             {["विज्ञान", "कृषि", "प्रौद्योगिकी", "कला", "शिक्षा", "खेल"].map((cat) => (
               <button 
                 key={cat} 
                 onClick={() => handleCategoryClick(cat)}
                 className="px-10 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase text-xs tracking-widest hover:bg-primary hover:text-black transition-all hover:scale-105 active:scale-95"
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#070707] py-16 border-b-2 border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: t('stats_contributors'), val: "5,234", icon: <Users className="text-primary" />, href: "/contributors" },
              { label: t('stats_videos'), val: "12,890", icon: <Activity className="text-secondary" />, href: "/gallery" },
              { label: t('stats_fields'), val: "45", icon: <Zap className="text-yellow-400" />, href: "/analytics" },
              { label: "जिलें", val: "712", icon: <Globe className="text-blue-400" />, href: "/map" },
            ].map((stat, i) => (
              <Link key={i} href={stat.href} className="flex flex-col items-center p-10 cyber-glow-box rounded-[3rem] group hover:border-primary/40 transition-all cursor-pointer">
                <div className="p-5 bg-white/5 rounded-[1.5rem] mb-6 active-icon group-hover:scale-125 group-hover:rotate-6 transition-all">{stat.icon}</div>
                <div className="text-5xl font-black text-white mb-2 tracking-tighter group-hover:text-primary transition-colors">{stat.val}</div>
                <div className="text-[11px] font-black text-white/30 uppercase tracking-[0.3em] text-center">{stat.label}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Contributors Grid */}
      <section className="container mx-auto px-4 py-32">
        <div className="text-center mb-24 space-y-8">
          <div className="flex items-center justify-center gap-4 text-primary font-black">
            <Award className="h-14 w-14 active-icon" />
            <span className="uppercase tracking-[0.6em] text-lg md:text-xl">{t('featured_badge')}</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-bold font-headline text-white tracking-tighter glow-text leading-none">{t('featured_title')}</h2>
          <div className="w-48 h-3 bg-primary/20 mx-auto rounded-full"></div>
        </div>
        
        {isFeaturedLoading ? (
           <div className="flex justify-center"><Loader2 className="animate-spin text-primary w-20 h-20" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {featuredData?.map((item: any) => (
              <ContributorCard 
                key={item.id} 
                id={item.id}
                name={item.name}
                role={item.bioSummary.substring(0, 30) + '...'}
                category={item.categoryIds[0]}
                imageUrl={item.profilePictureUrl}
                socials={{ youtube: item.youtubeUrl }}
                featured 
              />
            ))}
            {!featuredData || featuredData.length === 0 && <p className="text-center text-white/40 col-span-3">अभी कोई फीचर कंट्रीब्यूटर नहीं है।</p>}
          </div>
        )}
      </section>

      {/* Activity Feed & Submission Form Section */}
      <section className="container mx-auto px-4 py-36 grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
        <div className="lg:col-span-7 space-y-16">
          <div className="flex flex-col sm:flex-row items-center justify-between border-b-8 border-secondary pb-10 gap-8">
             <h2 className="text-6xl font-bold font-headline text-white flex items-center gap-6 glow-text leading-none">
               <Share2 className="h-16 w-16 text-secondary active-icon" /> {t('social_feed_title')}
             </h2>
             <Link href="/gallery" className="bg-secondary text-white px-10 py-4 rounded-[1.5rem] font-black hover:bg-secondary/80 transition-all flex items-center gap-4 text-lg uppercase tracking-widest shadow-2xl active:scale-95">
               गैलरी <Globe className="h-6 w-6" />
             </Link>
          </div>
          <SocialFeed />
        </div>
        
        <aside className="lg:col-span-5 lg:sticky lg:top-32 space-y-16">
          <Card className="border-[8px] border-primary/20 bg-white/5 rounded-[5rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden neon-border-primary backdrop-blur-3xl">
             <div className="h-5 tiranga-gradient"></div>
             <CardHeader className="p-12 pb-8">
                <CardTitle className="text-4xl font-headline text-white flex items-center gap-6 glow-text leading-tight">
                  <UserCheck className="h-12 w-12 text-primary active-icon" /> {t('add_contribution')}
                </CardTitle>
                <CardTitle className="text-white/40 font-black text-xl mt-4 italic border-l-4 border-primary pl-6">
                  "भारत के गौरव बनें, अपनी विशेषज्ञता आज ही साझा करें।"
                </CardTitle>
             </CardHeader>
             <CardContent className="p-12 pt-0 space-y-10">
                <form className="space-y-10" onSubmit={(e) => { e.preventDefault(); router.push('/join'); }}>
                  <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-4">
                      <Label className="font-black text-white flex items-center gap-3 text-lg uppercase tracking-widest"><Users className="h-5 w-5 text-primary" /> आपका नाम</Label>
                      <Input placeholder="जैसे: डॉ. राजेश कुमार" className="rounded-[1.5rem] bg-white/5 border-2 border-white/10 h-20 text-xl font-black placeholder:text-white/10 text-white focus:border-primary transition-all px-8" />
                    </div>
                    <div className="space-y-4">
                      <Label className="font-black text-white flex items-center gap-3 text-lg uppercase tracking-widest"><Filter className="h-5 w-5 text-primary" /> क्षेत्र / श्रेणी</Label>
                      <Input placeholder="जैसे: कृषि, विज्ञान, प्रौद्योगिकी" className="rounded-[1.5rem] bg-white/5 border-2 border-white/10 h-20 text-xl font-black placeholder:text-white/10 text-white focus:border-primary transition-all px-8" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase text-white/20 tracking-widest">यूट्यूब लिंक</Label>
                      <Input placeholder="URL यहाँ डालें" className="rounded-2xl bg-white/5 border border-white/10 h-14 text-sm text-white focus:border-red-500 transition-all px-6" />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-xs font-black uppercase text-white/20 tracking-widest">फेसबुक लिंक</Label>
                      <Input placeholder="URL यहाँ डालें" className="rounded-2xl bg-white/5 border border-white/10 h-14 text-sm text-white focus:border-blue-600 transition-all px-6" />
                    </div>
                  </div>
                  <div className="pt-6">
                    <Button type="submit" className="w-full h-24 rounded-[2.5rem] bg-secondary text-white font-black text-3xl gap-6 shadow-[0_30px_60px_rgba(19,136,8,0.4)] hover:bg-secondary/90 transition-all hover:scale-105 active:scale-95 group">
                        <Send className="h-10 w-10 fill-current group-hover:translate-x-2 transition-transform" /> ✅ {t('submit_btn')}
                    </Button>
                  </div>
                </form>
                <p className="text-xs text-center text-white/20 font-black italic tracking-widest">* जानकारी सबमिट करके आप राष्ट्र-निर्माण की डिजिटल नीतियों से सहमत होते हैं।</p>
             </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  );
}
