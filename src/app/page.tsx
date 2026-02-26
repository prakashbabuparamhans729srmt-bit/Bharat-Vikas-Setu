import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ContributorCard } from '@/components/ContributorCard';
import { SocialFeed } from '@/components/SocialFeed';
import { Search, Filter, TrendingUp, Award, Users } from 'lucide-react';
import Link from 'next/link';

const FEATURED = [
  {
    id: "1",
    name: "डॉ. राजेश कुमार",
    role: "विज्ञान एवं अनुसंधान",
    category: "विज्ञान",
    imageUrl: "https://picsum.photos/seed/dr-rajesh/400/400",
    socials: { youtube: "#", twitter: "#" }
  },
  {
    id: "2",
    name: "नेहा शर्मा",
    role: "अंतरिक्ष प्रौद्योगिकी",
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
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-white py-12 md:py-24 border-b">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 text-center lg:text-left">
            <BadgeComponent text="सबका साथ, सबका विकास, सबका विश्वास" className="mb-6 mx-auto lg:mx-0" />
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter text-navy mb-6">
              भारत विकास सेतु <br />
              <span className="text-primary">राष्ट्र निर्माण में आपकी भागीदारी</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              खोजें और जुड़ें उन असाधारण भारतीयों से जो विज्ञान, कला, कृषि और प्रौद्योगिकी के माध्यम से देश को नई ऊंचाइयों पर ले जा रहे हैं।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="योगदानकर्ता खोजें..." 
                  className="w-full h-12 pl-10 pr-4 rounded-full border-2 border-primary/20 focus:border-primary focus:ring-primary focus:outline-none transition-all shadow-sm"
                />
              </div>
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
                खोजें
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block h-[500px]">
             <div className="absolute inset-0 bg-primary/5 rounded-[3rem] rotate-3"></div>
             <Image 
                src="https://picsum.photos/seed/india-dev/1200/800"
                alt="Digital India"
                fill
                className="object-cover rounded-[3rem] -rotate-3 border-4 border-white shadow-2xl"
                priority
                data-ai-hint="digital India"
             />
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border-t-4 border-secondary flex items-center gap-4 animate-bounce">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-secondary" />
                </div>
                <div>
                  <div className="text-xl font-bold text-navy">12,890+</div>
                  <div className="text-xs text-muted-foreground">सफल योगदान</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold mb-2">
              <Award className="h-5 w-5" />
              <span>आज के प्रमुख योगदानकर्ता</span>
            </div>
            <h2 className="text-3xl font-bold font-headline text-navy">प्रेरणादायक व्यक्तित्व</h2>
          </div>
          <Link href="/contributors" className="text-sm font-medium text-accent hover:underline hidden sm:block">
            सभी देखें →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED.map((item) => (
            <ContributorCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* Categories & Social Feed */}
      <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-2xl font-bold font-headline text-navy flex items-center gap-2">
               <Filter className="h-5 w-5 text-primary" /> श्रेणियाँ
             </h2>
          </div>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="flex flex-wrap h-auto bg-transparent p-0 gap-2 mb-8">
              {["all", "science", "tech", "art", "sports", "agriculture"].map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="rounded-full border px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white transition-all capitalize"
                >
                  {cat === 'all' ? 'सभी' : cat === 'science' ? 'विज्ञान' : cat === 'tech' ? 'प्रौद्योगिकी' : cat === 'art' ? 'कला' : cat === 'sports' ? 'खेल' : 'कृषि'}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="all" className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-0">
              {GRID_CONTRIBUTORS.map((item) => (
                <ContributorCard key={item.id} {...item} />
              ))}
            </TabsContent>
            {/* Other tabs would filter this list in a real app */}
          </Tabs>
        </div>
        
        <aside className="lg:sticky lg:top-24">
          <SocialFeed />
          <div className="mt-8 bg-navy p-8 rounded-2xl text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
             <h3 className="text-xl font-bold font-headline mb-4 relative z-10">क्या आप भी योगदान देना चाहते हैं?</h3>
             <p className="text-white/80 text-sm mb-6 leading-relaxed relative z-10">
               अपनी विशेषज्ञता साझा करें और भारत के विकास में भागीदार बनें। आज ही अपनी प्रोफाइल बनाएं।
             </p>
             <Button variant="secondary" className="w-full font-bold" asChild>
                <Link href="/join">अभी शुरू करें</Link>
             </Button>
          </div>
        </aside>
      </section>

      {/* Submission Teaser */}
      <section className="bg-secondary/5 py-16 border-y">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <Users className="h-12 w-12 text-secondary" />
          </div>
          <h2 className="text-3xl font-bold font-headline text-navy mb-4">हमारी कम्युनिटी का हिस्सा बनें</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            5,000 से अधिक योगदानकर्ता पहले से ही इस मंच का लाभ उठा रहे हैं। अपने कार्य को दुनिया के सामने लाने के लिए तैयार हैं?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link href="/join">योगदान जोड़ें</Link>
            </Button>
            <Button size="lg" variant="outline">
              गाइडलाइन्स पढ़ें
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function BadgeComponent({ text, className }: { text: string; className?: string }) {
  return (
    <div className={`inline-flex items-center px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-bold tracking-wide uppercase ${className}`}>
      <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
      {text}
    </div>
  );
}