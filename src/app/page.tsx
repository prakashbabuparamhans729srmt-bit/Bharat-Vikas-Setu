
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users, Sparkles, Globe, Send, UserCheck, BookOpen, Share2 } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/context/LanguageContext';

const FEATURED = [
  {
    id: "1",
    name: "डॉ. राजेश कुमार",
    role: "वरिष्ठ वैज्ञानिक",
    category: "science",
    imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400",
    socials: { youtube: "#", twitter: "#", facebook: "#" }
  },
  {
    id: "2",
    name: "नेहा शर्मा",
    role: "एयरोस्पेस इंजीनियर",
    category: "tech",
    imageUrl: "https://picsum.photos/seed/neha-sharma/400/400",
    socials: { instagram: "#", youtube: "#", twitter: "#" }
  },
  {
    id: "3",
    name: "राम सिंह",
    role: "आधुनिक कृषि क्रांति",
    category: "agriculture",
    imageUrl: "https://picsum.photos/seed/farmer-progressive/400/400",
    socials: { facebook: "#", youtube: "#", instagram: "#" }
  }
];

const GRID_CONTRIBUTORS = [
  { id: "4", name: "अमित वर्मा", role: "सॉफ्टवेयर इंजीनियर", category: "tech", imageUrl: "https://picsum.photos/seed/4/400/400", socials: { twitter: "#", youtube: "#" } },
  { id: "5", name: "डॉ. मीना", role: "ग्रामीण स्वास्थ्य सेवा", category: "health", imageUrl: "https://picsum.photos/seed/5/400/400", socials: { facebook: "#", twitter: "#" } },
  { id: "6", name: "सुनील दत्त", role: "शिक्षा सुधारक", category: "education", imageUrl: "https://picsum.photos/seed/6/400/400", socials: { youtube: "#", facebook: "#" } },
  { id: "7", name: "प्रिया सेन", role: "लोक कलाकार", category: "art", imageUrl: "https://picsum.photos/seed/7/400/400", socials: { instagram: "#", youtube: "#" } },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-0 pb-12 bg-[#070707]">
      {/* 30% Hero Section + Search */}
      <section className="relative w-full overflow-hidden pt-12 pb-24 border-b-8 border-[#161C21]">
        <div className="absolute top-0 left-0 w-full h-3 tiranga-gradient"></div>
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-10">
          <div className="z-10 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-[#07F1D6]/10 border border-[#07F1D6]/30 text-[#07F1D6] text-sm font-black tracking-widest uppercase shadow-sm">
              <Sparkles className="h-4 w-4 mr-2 active-icon" /> {t('tagline')} 🇮🇳
            </div>
            <h1 className="text-5xl md:text-8xl font-bold font-headline tracking-tighter text-white leading-none glow-text">
              {t('hero_title')} <br />
              <span className="text-[#07F1D6] italic">{t('hero_subtitle')}</span>
            </h1>
            <p className="text-2xl text-white/70 max-w-xl mx-auto lg:mx-0 leading-relaxed font-semibold italic">
              {t('hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
              <div className="relative flex-1 max-w-md group">
                <Search className="absolute left-4 top-4 h-6 w-6 text-[#07F1D6] active-icon group-focus-within:text-[#07F1D6]" />
                <input 
                  type="text" 
                  placeholder={t('search_placeholder')} 
                  className="w-full h-16 pl-14 pr-4 rounded-3xl border-2 border-white/10 bg-[#161C21] shadow-xl focus:border-[#07F1D6] focus:ring-4 focus:ring-[#07F1D6]/10 focus:outline-none transition-all text-white placeholder:text-white/30 text-lg font-bold"
                />
              </div>
              <Button size="lg" className="rounded-3xl bg-[#07F1D6] text-black hover:bg-[#07F1D6]/90 font-black h-16 px-12 shadow-2xl flex items-center gap-3">
                <Filter className="h-6 w-6 active-icon text-black" /> {t('filter_btn')}
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block h-[550px]">
             <div className="relative h-full w-full overflow-hidden rounded-[4rem] border-8 border-[#161C21] shadow-[0_0_60px_rgba(7,241,214,0.15)] group">
                <Image 
                    src="https://picsum.photos/seed/india-development/1200/800"
                    alt="Bharat Vikas"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    priority
                    data-ai-hint="India development"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/80 via-transparent to-transparent"></div>
             </div>
             
             <div className="absolute -bottom-10 -left-10 glass-card p-10 rounded-[3rem] shadow-2xl flex items-center gap-6 border-l-[12px] border-[#07F1D6] animate-bounce-slow bg-[#161C21]/80 border-white/10">
                <div className="w-16 h-16 bg-[#07F1D6]/20 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(7,241,214,0.4)]">
                  <TrendingUp className="text-[#07F1D6] active-icon w-10 h-10" />
                </div>
                <div>
                  <div className="text-4xl font-black text-white tracking-tighter">12,890+</div>
                  <div className="text-xs text-[#07F1D6] font-black uppercase tracking-[0.2em]">{t('stats_videos')}</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 25% Featured Contributors */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-20 space-y-6">
          <div className="flex items-center justify-center gap-3 text-[#07F1D6] font-black">
            <Award className="h-10 w-10 active-icon" />
            <span className="uppercase tracking-[0.5em] text-sm md:text-base">{t('featured_badge')}</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-headline text-white tracking-tight glow-text">{t('featured_title')}</h2>
          <div className="w-32 h-2 bg-[#07F1D6]/30 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURED.map((item) => (
            <ContributorCard key={item.id} {...item} featured />
          ))}
        </div>
      </section>

      {/* 15% Category Wise Filter & Grid */}
      <section className="bg-[#161C21]/50 py-24 border-y-4 border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-10">
             <div className="space-y-2 text-center lg:text-left">
                <h2 className="text-4xl font-bold font-headline text-white flex items-center justify-center lg:justify-start gap-4">
                  <Filter className="h-10 w-10 text-[#07F1D6] active-icon" /> {t('categories_title')}
                </h2>
                <p className="text-white/50 font-bold ml-0 lg:ml-14 uppercase tracking-widest text-xs">{t('categories_desc')}</p>
             </div>
             <Tabs defaultValue="all" className="w-full max-w-5xl">
                <TabsList className="flex flex-wrap h-auto bg-[#070707] p-3 gap-3 rounded-3xl border-2 border-white/5 shadow-inner">
                  {["all", "science", "tech", "art", "sports", "agriculture", "education"].map((cat) => (
                    <TabsTrigger 
                      key={cat} 
                      value={cat}
                      className="rounded-2xl px-8 py-4 data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black transition-all capitalize font-black text-white/60 hover:text-white shadow-sm text-sm"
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
          <div className="flex flex-col sm:flex-row items-center justify-between border-b-8 border-[#07F1D6]/20 pb-8 gap-6">
             <h2 className="text-5xl font-bold font-headline text-white flex items-center gap-5 glow-text">
               <Share2 className="h-12 w-12 text-[#07F1D6] active-icon" /> 📸 {t('social_feed_title')}
             </h2>
             <Link href="#" className="bg-[#07F1D6]/10 text-[#07F1D6] px-6 py-2 rounded-xl font-black hover:bg-[#07F1D6] hover:text-black transition-all flex items-center gap-2 text-sm uppercase tracking-widest">
               EXPLORE <Globe className="h-4 w-4" />
             </Link>
          </div>
          <SocialFeed />
        </div>
        
        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-12">
          <Card className="border-[6px] border-[#07F1D6]/20 bg-[#161C21] rounded-[4rem] shadow-2xl overflow-hidden neon-border-primary">
             <div className="h-4 tiranga-gradient"></div>
             <CardHeader className="p-10">
                <CardTitle className="text-3xl font-headline text-white flex items-center gap-4 glow-text">
                  <UserCheck className="h-8 w-8 text-[#07F1D6] active-icon" /> {t('add_contribution')}
                </CardTitle>
                <CardDescription className="text-white/40 font-bold text-lg mt-2 italic">भारत के गौरव बनें, अपनी विशेषज्ञता साझा करें।</CardDescription>
             </CardHeader>
             <CardContent className="p-10 pt-0 space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <Label className="font-black text-white flex items-center gap-2"><Users className="h-4 w-4 text-[#07F1D6]" /> आपका नाम</Label>
                    <Input placeholder="जैसे: डॉ. राजेश कुमार" className="rounded-2xl bg-white/5 border-none h-16 text-lg font-bold placeholder:text-white/20 text-white" />
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black text-white flex items-center gap-2"><Filter className="h-4 w-4 text-[#07F1D6]" /> क्षेत्र / श्रेणी</Label>
                    <Input placeholder="जैसे: कृषि, विज्ञान" className="rounded-2xl bg-white/5 border-none h-16 text-lg font-bold placeholder:text-white/20 text-white" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-white/40">यूट्यूब लिंक</Label>
                    <Input placeholder="URL यहाँ डालें" className="rounded-xl bg-white/5 border-none h-12 text-sm text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black uppercase text-white/40">फेसबुक लिंक</Label>
                    <Input placeholder="URL यहाँ डालें" className="rounded-xl bg-white/5 border-none h-12 text-sm text-white" />
                  </div>
                </div>
                <div className="pt-4">
                  <Button className="w-full h-20 rounded-[2rem] bg-[#07F1D6] text-black font-black text-2xl gap-4 shadow-[0_20px_50px_rgba(7,241,214,0.3)] hover:bg-[#07F1D6]/90 transition-all hover:scale-105">
                     <Send className="h-8 w-8 fill-current" /> ✅ {t('submit_btn')}
                  </Button>
                </div>
                <p className="text-xs text-center text-white/40 italic font-bold">* जानकारी सबमिट करके आप राष्ट्र-निर्माण की नीतियों से सहमत होते हैं।</p>
             </CardContent>
          </Card>

          <div className="bg-[#161C21] p-12 rounded-[4rem] border-4 border-[#07F1D6]/20 relative overflow-hidden group shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
             <div className="absolute top-0 right-0 w-48 h-48 bg-[#07F1D6]/10 rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-[#07F1D6]/20 transition-all"></div>
             <h3 className="text-3xl font-bold font-headline mb-6 text-white relative z-10 leading-tight">क्या आप 'वर्किंग ब्लॉग' शुरू करना चाहते हैं?</h3>
             <p className="text-white/70 text-lg mb-10 leading-relaxed relative z-10 italic">
               अपने दैनिक शोध और विकास कार्यों को लाइव साझा करें और लाखों लोगों को प्रेरित करें।
             </p>
             <Button variant="default" className="w-full h-16 rounded-2xl font-black bg-white text-black hover:bg-[#07F1D6] hover:text-black transition-all shadow-xl group/btn flex items-center justify-center gap-3" asChild>
                <Link href="/join">
                  <BookOpen className="h-6 w-6 text-[#07F1D6] transition-colors" /> अभी साइन-अप करें
                </Link>
             </Button>
          </div>
        </aside>
      </section>

      {/* 10% Stats Banner & Quick Summary */}
      <section className="relative py-28 bg-[#070707] overflow-hidden border-t-8 border-white/5">
        <div className="absolute top-0 left-0 w-full h-2 tiranga-gradient"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-12">
            <div className="p-8 bg-[#161C21] rounded-[3rem] border-2 border-[#07F1D6]/20 shadow-[0_0_30px_rgba(7,241,214,0.2)]">
              <Users className="h-20 w-20 text-[#07F1D6] active-icon" />
            </div>
          </div>
          <h2 className="text-6xl font-bold font-headline text-white mb-8 glow-text tracking-tighter">हमारी विशाल कम्युनिटी का हिस्सा बनें</h2>
          <p className="text-white/50 max-w-3xl mx-auto mb-16 text-2xl font-semibold leading-relaxed">
            5,234 से अधिक उत्साही भारतीय पहले से ही इस सेतु का उपयोग कर रहे हैं। <br /> क्या आप अगला नाम होंगे?
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-6xl mx-auto mt-20">
             <div className="p-12 bg-[#161C21] border border-white/5 rounded-[3rem] border-b-8 border-primary group hover:-translate-y-4 transition-all shadow-2xl">
                <div className="text-6xl font-black text-primary mb-3 group-hover:scale-110 transition-transform">5,234</div>
                <div className="text-sm text-white/60 font-black uppercase tracking-[0.3em]">{t('stats_contributors')}</div>
             </div>
             <div className="p-12 bg-[#161C21] border border-white/5 rounded-[3rem] border-b-8 border-secondary group hover:-translate-y-4 transition-all shadow-2xl">
                <div className="text-6xl font-black text-secondary mb-3 group-hover:scale-110 transition-transform">12,890</div>
                <div className="text-sm text-white/60 font-black uppercase tracking-[0.3em]">{t('stats_videos')}</div>
             </div>
             <div className="p-12 bg-[#161C21] border border-white/5 rounded-[3rem] border-b-8 border-[#07F1D6] group hover:-translate-y-4 transition-all shadow-2xl">
                <div className="text-6xl font-black text-[#07F1D6] mb-3 group-hover:scale-110 transition-transform">45</div>
                <div className="text-sm text-white/60 font-black uppercase tracking-[0.3em]">{t('stats_fields')}</div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
