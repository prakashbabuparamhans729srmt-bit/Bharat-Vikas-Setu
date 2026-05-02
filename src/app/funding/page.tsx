
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  ShieldCheck, 
  Target, 
  TrendingUp, 
  Zap, 
  Globe, 
  HandHeart,
  ArrowRight,
  Sparkles,
  PieChart,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const FUNDING_PROJECTS = [
  { id: 1, title: "गाँव में पहली डिजिटल लाइब्रेरी", location: "बस्तर, छत्तीसगढ़", raised: "₹1.5L", goal: "₹2.0L", supporters: 120, category: "Education" },
  { id: 2, title: "स्मार्ट सिंचाई सोलर पैनल", location: "कच्छ, गुजरात", raised: "₹4.2L", goal: "₹5.0L", supporters: 245, category: "Agriculture" },
  { id: 3, title: "ग्रामीण स्वास्थ्य केंद्र अपग्रेड", location: "पुणे, महाराष्ट्र", raised: "₹85K", goal: "₹3.0L", supporters: 56, category: "Health" },
];

export default function FundingPage() {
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
            <HandHeart className="w-4 h-4 mr-2 active-icon" /> राष्ट्र निर्माण में सहयोग
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            विकास <span className="text-primary italic">फंडिंग</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "आपका छोटा सा योगदान भारत के भविष्य को बड़ा आकार दे सकता है।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Funding List */}
          <div className="lg:col-span-8 space-y-10">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4">
                <Target className="text-primary active-icon w-8 h-8" /> सक्रिय प्रोजेक्ट्स
              </h2>
              <Badge className="bg-secondary/20 text-secondary uppercase font-black px-4 py-1">100% पारदर्शी</Badge>
            </div>

            <div className="grid grid-cols-1 gap-10">
              {FUNDING_PROJECTS.map((project) => {
                const percentage = (parseFloat(project.raised.replace(/[₹L]/g, '')) / parseFloat(project.goal.replace(/[₹L]/g, ''))) * 100;
                return (
                  <Card key={project.id} className="glass-card border-white/5 rounded-[3rem] p-10 relative overflow-hidden group hover:border-primary/40 transition-all">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -mr-24 -mt-24"></div>
                    
                    <div className="space-y-8">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2">
                          <Badge className="bg-white/5 text-white/40 uppercase font-black text-[10px] tracking-widest">{project.category}</Badge>
                          <h3 className="text-4xl font-black group-hover:text-primary transition-colors">{project.title}</h3>
                          <p className="text-white/40 font-bold flex items-center gap-2 italic"><Globe size={14} className="text-secondary" /> {project.location}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-4xl font-black text-primary">{project.raised}</p>
                          <p className="text-[10px] font-bold text-white/20 uppercase">अब तक प्राप्त</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between text-sm font-bold uppercase tracking-tighter">
                          <span className="text-white/20">प्रगति ({percentage.toFixed(0)}%)</span>
                          <span className="text-white">लक्ष्य: {project.goal}</span>
                        </div>
                        <Progress value={percentage} className="h-4 bg-white/5" />
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="flex items-center gap-4">
                          <div className="flex -space-x-3">
                            {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-[#070707] bg-white/10" />)}
                          </div>
                          <span className="text-sm font-bold text-white/40">{project.supporters}+ सहयोगियों ने हाथ बढ़ाया</span>
                        </div>
                        <Button className="bg-primary text-black font-black px-12 h-16 rounded-2xl shadow-2xl hover:scale-105 transition-all gap-3 text-xl">
                          <Heart className="fill-current" /> सहयोग करें
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Sidebar Stats & Trust */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <PieChart className="text-primary active-icon w-8 h-8" /> इम्पैक्ट रिपोर्ट
              </h3>
              <div className="space-y-8">
                {[
                  { label: "कुल प्रोजेक्ट्स पूरे", value: "450+", icon: <ShieldCheck /> },
                  { label: "कुल सहयोग राशि", value: "₹5.4Cr+", icon: <TrendingUp /> },
                  { label: "लाभार्थी जिले", value: "85", icon: <Zap /> },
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

            <Card className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Sparkles className="text-secondary active-icon w-8 h-8" /> आपका योगदान
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "आप अपनी मेहनत की कमाई राष्ट्र निर्माण के विश्वसनीय प्रोजेक्ट्स में लगा रहे हैं। हम इसकी सराहना करते हैं।"
              </p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
                <ShieldCheck className="text-secondary" />
                <span className="text-[10px] font-black uppercase text-white/40">सुरक्षित एवं प्रमाणित भुगतान</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
