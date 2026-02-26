import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users, Sparkles, Globe } from 'lucide-react';
import Link from 'next/link';

const FEATURED = [
  {
    id: "1",
    name: "डॉ. राजेश कुमार",
    role: "वरिष्ठ वैज्ञानिक",
    category: "विज्ञान",
    imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400",
    socials: { youtube: "#", twitter: "#" }
  },
  {
    id: "2",
    name: "नेहा शर्मा",
    role: "एयरोस्पेस इंजीनियर",
    category: "प्रौद्योगिकी",
    imageUrl: "https://picsum.photos/seed/neha-sharma/400/400",
    socials: { instagram: "#", youtube: "#" }
  },
  {
    id: "3",
    name: "राम सिंह",
    role: "आधुनिक कृषि क्रांति",
    category: "कृषि",
    imageUrl: "https://picsum.photos/seed/farmer-progressive/400/400",
    socials: { facebook: "#", youtube: "#" }
  }
];

const GRID_CONTRIBUTORS = [
  { id: "4", name: "अमित वर्मा", role: "सॉफ्टवेयर इंजीनियर", category: "प्रौद्योगिकी", imageUrl: "https://picsum.photos/seed/4/400/400", socials: { twitter: "#" } },
  { id: "5", name: "डॉ. मीना", role: "ग्रामीण स्वास्थ्य सेवा", category: "स्वास्थ्य", imageUrl: "https://picsum.photos/seed/5/400/400", socials: { facebook: "#" } },
  { id: "6", name: "सुनील दत्त", role: "शिक्षा सुधारक", category: "शिक्षा", imageUrl: "https://picsum.photos/seed/6/400/400", socials: { youtube: "#" } },
  { id: "7", name: "प्रिया सेन", role: "लोक कलाकार", category: "कला", imageUrl: "https://picsum.photos/seed/7/400/400", socials: { instagram: "#" } },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-12 bg-background">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden pt-20 pb-24 border-b border-white/5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent/5 rounded-full blur-[100px]"></div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold tracking-widest uppercase">
              <Sparkles className="h-3 w-3 mr-2 active-icon" /> सबका साथ, सबका विकास
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-white leading-tight">
              भारत विकास सेतु <br />
              <span className="text-primary glow-text">राष्ट्र निर्माण में आपकी भागीदारी</span>
            </h1>
            <p className="text-xl text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              खोजें और जुड़ें उन असाधारण भारतीयों से जो विज्ञान, कला, कृषि और प्रौद्योगिकी के माध्यम से देश को नई ऊंचाइयों पर ले जा रहे हैं।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-4 h-5 w-5 text-primary active-icon" />
                <input 
                  type="text" 
                  placeholder="योगदानकर्ता खोजें..." 
                  className="w-full h-14 pl-12 pr-4 rounded-2xl border border-white/10 bg-white/5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-white placeholder:text-white/30"
                />
              </div>
              <Button size="lg" className="rounded-2xl bg-primary text-black hover:bg-primary/90 font-bold h-14 px-10 shadow-lg shadow-primary/20">
                खोजें
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block h-[550px]">
             <div className="absolute inset-0 bg-primary/20 rounded-[4rem] blur-[2px] rotate-3 translate-x-4 translate-y-4"></div>
             <div className="relative h-full w-full overflow-hidden rounded-[4rem] border-2 border-white/10 shadow-2xl">
                <Image 
                    src="https://picsum.photos/seed/india-dev/1200/800"
                    alt="Digital India"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="digital India"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
             </div>
             
             <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-3xl shadow-2xl flex items-center gap-5 border-l-4 border-primary animate-pulse">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="text-primary active-icon w-8 h-8" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white glow-text">12,890+</div>
                  <div className="text-xs text-white/50 font-medium">सफल डिजिटल योगदान</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Award className="h-6 w-6 active-icon" />
              <span className="uppercase tracking-widest text-sm">प्रगतिशील भारत</span>
            </div>
            <h2 className="text-4xl font-bold font-headline text-white tracking-tight">प्रेरणादायक व्यक्तित्व</h2>
          </div>
          <Link href="/contributors" className="text-sm font-bold text-primary hover:glow-text transition-all hidden sm:flex items-center gap-1">
            सभी देखें <Globe className="h-4 w-4 ml-1 active-icon" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED.map((item) => (
            <ContributorCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* Categories & Social Feed */}
      <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-16 items-start py-12">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center justify-between">
             <h2 className="text-3xl font-bold font-headline text-white flex items-center gap-3">
               <Filter className="h-6 w-6 text-primary active-icon" /> मुख्य श्रेणियाँ
             </h2>
          </div>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="flex flex-wrap h-auto bg-white/5 p-2 gap-2 mb-10 rounded-2xl border border-white/5">
              {["all", "science", "tech", "art", "sports", "agriculture"].map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-xl px-8 py-3 data-[state=active]:bg-primary data-[state=active]:text-black transition-all capitalize font-bold text-white/60 hover:text-white"
                >
                  {cat === 'all' ? 'सभी' : cat === 'science' ? 'विज्ञान' : cat === 'tech' ? 'प्रौद्योगिकी' : cat === 'art' ? 'कला' : cat === 'sports' ? 'खेल' : 'कृषि'}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="all" className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-0">
              {GRID_CONTRIBUTORS.map((item) => (
                <ContributorCard key={item.id} {...item} />
              ))}
            </TabsContent>
          </Tabs>
        </div>
        
        <aside className="lg:sticky lg:top-28 space-y-8">
          <SocialFeed />
          <div className="bg-secondary p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-primary/20 transition-all"></div>
             <h3 className="text-2xl font-bold font-headline mb-5 text-white relative z-10 glow-text">क्या आप भी देश के विकास में योगदान देना चाहते हैं?</h3>
             <p className="text-white/50 text-base mb-8 leading-relaxed relative z-10">
               अपनी विशेषज्ञता साझा करें और भारत के विकास में भागीदार बनें। आज ही अपनी प्रोफाइल बनाएं।
             </p>
             <Button variant="default" className="w-full h-14 rounded-2xl font-extrabold bg-primary text-black hover:bg-primary/90 transition-all shadow-xl" asChild>
                <Link href="/join" className="flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5 active-icon text-black" /> अभी शुरू करें
                </Link>
             </Button>
          </div>
        </aside>
      </section>

      {/* Submission Teaser */}
      <section className="relative py-24 border-y border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-8">
            <div className="p-5 bg-primary/10 rounded-[2rem] border border-primary/20">
              <Users className="h-16 w-16 text-primary active-icon" />
            </div>
          </div>
          <h2 className="text-5xl font-bold font-headline text-white mb-6">हमारी कम्युनिटी का हिस्सा बनें</h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
            5,000 से अधिक योगदानकर्ता पहले से ही इस मंच का लाभ उठा रहे हैं। अपने कार्य को दुनिया के सामने लाने के लिए तैयार हैं?
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 px-12 h-16 rounded-2xl font-bold text-lg" asChild>
              <Link href="/join">योगदान जोड़ें</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-12 h-16 rounded-2xl font-bold text-lg">
              गाइडलाइन्स पढ़ें
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}