import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users, Sparkles, Globe, Send, UserCheck, BookOpen, Share2 } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const FEATURED = [
  {
    id: "1",
    name: "डॉ. राजेश कुमार",
    role: "वरिष्ठ वैज्ञानिक",
    category: "विज्ञान",
    imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400",
    socials: { youtube: "#", twitter: "#", facebook: "#" }
  },
  {
    id: "2",
    name: "नेहा शर्मा",
    role: "एयरोस्पेस इंजीनियर",
    category: "प्रौद्योगिकी",
    imageUrl: "https://picsum.photos/seed/neha-sharma/400/400",
    socials: { instagram: "#", youtube: "#", twitter: "#" }
  },
  {
    id: "3",
    name: "राम सिंह",
    role: "आधुनिक कृषि क्रांति",
    category: "कृषि",
    imageUrl: "https://picsum.photos/seed/farmer-progressive/400/400",
    socials: { facebook: "#", youtube: "#", instagram: "#" }
  }
];

const GRID_CONTRIBUTORS = [
  { id: "4", name: "अमित वर्मा", role: "सॉफ्टवेयर इंजीनियर", category: "प्रौद्योगिकी", imageUrl: "https://picsum.photos/seed/4/400/400", socials: { twitter: "#", youtube: "#" } },
  { id: "5", name: "डॉ. मीना", role: "ग्रामीण स्वास्थ्य सेवा", category: "स्वास्थ्य", imageUrl: "https://picsum.photos/seed/5/400/400", socials: { facebook: "#", twitter: "#" } },
  { id: "6", name: "सुनील दत्त", role: "शिक्षा सुधारक", category: "शिक्षा", imageUrl: "https://picsum.photos/seed/6/400/400", socials: { youtube: "#", facebook: "#" } },
  { id: "7", name: "प्रिया सेन", role: "लोक कलाकार", category: "कला", imageUrl: "https://picsum.photos/seed/7/400/400", socials: { instagram: "#", youtube: "#" } },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-12 bg-background">
      {/* 30% Hero Section + Search */}
      <section className="relative w-full overflow-hidden pt-12 pb-24 border-b border-accent/5">
        <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
        <div className="absolute top-2 left-0 w-full h-2 bg-white"></div>
        <div className="absolute top-4 left-0 w-full h-2 bg-secondary"></div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-10">
          <div className="z-10 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black tracking-widest uppercase">
              <Sparkles className="h-3 w-3 mr-2 active-icon" /> सबका साथ, सबका विकास, सबका विश्वास
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-accent leading-tight">
              भारत विकास सेतु <br />
              <span className="text-primary">राष्ट्र निर्माण में आपकी भागीदारी</span>
            </h1>
            <p className="text-xl text-accent/60 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              खोजें और जुड़ें उन असाधारण भारतीयों से जो विज्ञान, कला, कृषि और प्रौद्योगिकी के माध्यम से देश को नई ऊंचाइयों पर ले जा रहे हैं।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-4 h-5 w-5 text-accent active-icon" />
                <input 
                  type="text" 
                  placeholder="खोजें योगदानकर्ता..." 
                  className="w-full h-14 pl-12 pr-4 rounded-2xl border border-accent/10 bg-white shadow-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-accent placeholder:text-accent/30"
                />
              </div>
              <Button size="lg" className="rounded-2xl bg-accent text-white hover:bg-accent/90 font-bold h-14 px-10 shadow-lg">
                <Filter className="mr-2 h-5 w-5" /> फिल्टर
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block h-[500px]">
             <div className="relative h-full w-full overflow-hidden rounded-[3rem] border-4 border-white shadow-2xl">
                <Image 
                    src="https://picsum.photos/seed/india-hero/1200/800"
                    alt="Digital India"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="India development"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/40 via-transparent to-transparent"></div>
             </div>
             
             <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-5 border-l-8 border-primary animate-bounce-slow">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="text-primary active-icon w-8 h-8" />
                </div>
                <div>
                  <div className="text-2xl font-black text-accent">12,890+</div>
                  <div className="text-xs text-accent/50 font-bold uppercase">सफल डिजिटल योगदान</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 25% Featured Contributors */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary font-black">
            <Award className="h-8 w-8 active-icon" />
            <span className="uppercase tracking-[0.3em] text-sm">प्रगतिशील भारत</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-accent tracking-tight">✨ आज के प्रमुख योगदानकर्ता ✨</h2>
          <div className="w-24 h-1 bg-muted mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURED.map((item) => (
            <ContributorCard key={item.id} {...item} featured />
          ))}
        </div>
      </section>

      {/* 15% Category Filters */}
      <section className="bg-accent/5 py-20 border-y border-accent/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
             <h2 className="text-3xl font-bold font-headline text-accent flex items-center gap-3">
               <Filter className="h-7 w-7 text-primary active-icon" /> श्रेणियाँ:
             </h2>
             <Tabs defaultValue="all" className="w-full max-w-4xl">
                <TabsList className="flex flex-wrap h-auto bg-white p-2 gap-2 rounded-2xl border border-accent/5 shadow-sm">
                  {["all", "science", "tech", "art", "sports", "agriculture", "education"].map((cat) => (
                    <TabsTrigger 
                      key={cat} 
                      value={cat}
                      className="rounded-xl px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white transition-all capitalize font-bold text-accent/60 hover:text-accent"
                    >
                      {cat === 'all' ? 'सभी' : cat === 'science' ? 'विज्ञान' : cat === 'tech' ? 'प्रौद्योगिकी' : cat === 'art' ? 'कला' : cat === 'sports' ? 'खेल' : cat === 'agriculture' ? 'कृषि' : 'शिक्षा'}
                    </TabsTrigger>
                  ))}
                </TabsList>
             </Tabs>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {GRID_CONTRIBUTORS.map((item) => (
              <ContributorCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 20% Social Feed / Activity */}
      <section className="container mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-8 space-y-10">
          <div className="flex items-center justify-between border-b-4 border-secondary pb-4">
             <h2 className="text-4xl font-bold font-headline text-accent flex items-center gap-4">
               <Share2 className="h-10 w-10 text-secondary active-icon" /> 📸 सोशल मीडिया एक्टिविटी फीड
             </h2>
             <Link href="#" className="text-secondary font-black hover:underline flex items-center gap-1">
               सब देखें <Globe className="h-4 w-4" />
             </Link>
          </div>
          <SocialFeed />
        </div>
        
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-10">
          <Card className="border-4 border-primary/20 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden">
             <div className="h-3 tiranga-gradient"></div>
             <CardHeader className="p-8">
                <CardTitle className="text-2xl font-headline text-accent flex items-center gap-3">
                  <UserCheck className="h-6 w-6 text-primary" /> अपना योगदान जोड़ें
                </CardTitle>
                <CardDescription className="text-accent/50">भारत के विकास में भागीदार बनें</CardDescription>
             </CardHeader>
             <CardContent className="p-8 pt-0 space-y-6">
                <div className="space-y-3">
                  <Label className="font-bold text-accent">आपका नाम</Label>
                  <Input placeholder="जैसे: डॉ. राजेश कुमार" className="rounded-xl bg-accent/5 border-none h-12" />
                </div>
                <div className="space-y-3">
                  <Label className="font-bold text-accent">क्षेत्र / श्रेणी</Label>
                  <Input placeholder="जैसे: विज्ञान" className="rounded-xl bg-accent/5 border-none h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="यूट्यूब लिंक" className="rounded-xl bg-accent/5 border-none h-10 text-xs" />
                  <Input placeholder="फेसबुक लिंक" className="rounded-xl bg-accent/5 border-none h-10 text-xs" />
                </div>
                <Button className="w-full h-14 rounded-xl bg-secondary text-white font-black text-lg gap-2 shadow-xl hover:bg-secondary/90">
                   <Send className="h-5 w-5" /> ✅ सबमिट करें
                </Button>
                <p className="text-[10px] text-center text-accent/40 italic">
                  * सबमिट करने पर आप हमारी नीतियों से सहमत होते हैं।
                </p>
             </CardContent>
          </Card>

          <div className="bg-accent p-10 rounded-[3rem] border border-white/10 relative overflow-hidden group shadow-2xl shadow-accent/30">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/40 transition-all"></div>
             <h3 className="text-2xl font-bold font-headline mb-5 text-white relative z-10 leading-tight">क्या आप भी देश के विकास में योगदान देना चाहते हैं?</h3>
             <p className="text-white/60 text-sm mb-8 leading-relaxed relative z-10">
               अपनी विशेषज्ञता साझा करें और भारत के विकास में भागीदार बनें। आज ही अपनी प्रोफाइल बनाएं।
             </p>
             <Button variant="default" className="w-full h-14 rounded-2xl font-black bg-primary text-white hover:bg-white hover:text-accent transition-all shadow-xl" asChild>
                <Link href="/join" className="flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5 active-icon text-white group-hover:text-accent" /> अभी शुरू करें
                </Link>
             </Button>
          </div>
        </aside>
      </section>

      {/* 10% Stats / Teaser Section */}
      <section className="relative py-24 bg-white border-y border-accent/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 tiranga-gradient"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-10">
            <div className="p-6 bg-accent/5 rounded-[2.5rem] border border-accent/10 animate-pulse">
              <Users className="h-16 w-16 text-accent active-icon" />
            </div>
          </div>
          <h2 className="text-5xl font-bold font-headline text-accent mb-6">हमारी कम्युनिटी का हिस्सा बनें</h2>
          <p className="text-accent/50 max-w-2xl mx-auto mb-12 text-xl font-medium leading-relaxed">
            5,234 से अधिक योगदानकर्ता पहले से ही इस मंच का लाभ उठा रहे हैं। अपने कार्य को दुनिया के सामने लाने के लिए तैयार हैं?
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-12 h-16 rounded-2xl font-black text-lg shadow-xl" asChild>
              <Link href="/join">योगदान जोड़ें</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-accent/20 text-accent hover:bg-accent/5 px-12 h-16 rounded-2xl font-black text-lg">
              गाइडलाइन्स पढ़ें
            </Button>
          </div>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
             <div className="p-8 bg-accent/5 rounded-3xl border border-accent/10">
                <div className="text-4xl font-black text-primary mb-1">5,234</div>
                <div className="text-xs text-accent/50 font-bold uppercase tracking-widest">योगदानकर्ता</div>
             </div>
             <div className="p-8 bg-accent/5 rounded-3xl border border-accent/10">
                <div className="text-4xl font-black text-secondary mb-1">12,890</div>
                <div className="text-xs text-accent/50 font-bold uppercase tracking-widest">वीडियो</div>
             </div>
             <div className="p-8 bg-accent/5 rounded-3xl border border-accent/10">
                <div className="text-4xl font-black text-accent mb-1">45</div>
                <div className="text-xs text-accent/50 font-bold uppercase tracking-widest">क्षेत्र / श्रेणियाँ</div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}