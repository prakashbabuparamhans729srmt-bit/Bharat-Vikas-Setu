
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MessageSquare, 
  Users, 
  ArrowUp, 
  Share2, 
  Search, 
  PlusCircle, 
  Sparkles,
  Zap,
  Clock,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const DISCUSSIONS = [
  {
    id: 1,
    title: "ग्रामीण क्षेत्रों में सोलर पंप लगाने के लिए सरकारी सब्सिडी की जानकारी?",
    user: "किसान_विकास",
    category: "कृषि",
    replies: 24,
    votes: 156,
    time: "2 घंटे पहले"
  },
  {
    id: 2,
    title: "AI तकनीक का उपयोग कर हम कैसे शिक्षा प्रणाली को सुधार सकते हैं?",
    user: "शिक्षक_अमित",
    category: "शिक्षा",
    replies: 45,
    votes: 210,
    time: "5 घंटे पहले"
  },
  {
    id: 3,
    title: "स्वदेशी सॉफ्टवेयर बनाने के लिए कौन-कौन से स्टार्टअप फंड उपलब्ध हैं?",
    user: "टेक_इंडिया",
    category: "प्रौद्योगिकी",
    replies: 12,
    votes: 89,
    time: "8 घंटे पहले"
  }
];

export default function ForumPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [searchQuery, setSearchQuery] = useState('');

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
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-10">
          <div className="text-center lg:text-left space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full font-black uppercase">
              <Users className="w-4 h-4 mr-2 active-icon" /> विशेषज्ञों का मंच
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter glow-text">
              कम्युनिटी <span className="text-primary italic">फोरम</span>
            </h1>
            <p className="text-xl text-white/40 italic font-bold max-w-xl">
              "विचार साझा करें, प्रश्न पूछें और राष्ट्र निर्माण में एक-दूसरे की सहायता करें।"
            </p>
          </div>
          <Button className="h-20 px-10 bg-primary text-black font-black text-2xl gap-4 rounded-3xl shadow-2xl hover:scale-105 transition-all">
            <PlusCircle className="w-8 h-8 active-icon text-black" /> नया प्रश्न पूछें
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Search & Discussions */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-6 h-6" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="विषय या कीवर्ड से खोजें..." 
                className="h-20 pl-16 pr-6 bg-white/5 border-2 border-white/10 rounded-[2.5rem] text-xl font-bold focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-6">
              {DISCUSSIONS.map((post) => (
                <Card key={post.id} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
                  <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                    <div className="flex gap-6 items-start">
                      <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <ArrowUp className="w-6 h-6 text-primary active-icon cursor-pointer hover:scale-125" />
                        <span className="font-black text-xl">{post.votes}</span>
                      </div>
                      <div className="space-y-3">
                        <Badge className="bg-secondary/20 text-secondary uppercase font-black text-[10px] tracking-widest">{post.category}</Badge>
                        <h3 className="text-2xl font-black leading-tight group-hover:text-primary transition-colors cursor-pointer">{post.title}</h3>
                        <div className="flex items-center gap-4 text-xs font-bold text-white/30 uppercase tracking-widest">
                          <span className="flex items-center gap-1"><Users size={14} className="text-primary" /> {post.user}</span>
                          <span className="flex items-center gap-1"><Clock size={14} /> {post.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex md:flex-col items-center gap-4">
                      <div className="flex items-center gap-2 text-white/20 font-black">
                        <MessageSquare size={20} className="active-icon" /> {post.replies}
                      </div>
                      <Button variant="ghost" size="icon" className="text-white/20 hover:text-primary transition-all">
                        <Share2 size={20} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Categories */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-white/10 rounded-[3rem] p-10">
              <h2 className="text-2xl font-black font-headline mb-8 flex items-center gap-3 text-primary">
                <Sparkles className="active-icon w-8 h-8" /> ट्रेंडिंग टॉपिक्स
              </h2>
              <ul className="space-y-6">
                {["#डिजिटल_इंडिया", "#आत्मनिर्भर_कृषि", "#विज्ञान_शक्ति", "#शिक्षा_सुधार"].map((tag, i) => (
                  <li key={i} className="flex items-center justify-between group cursor-pointer">
                    <span className="font-bold text-white/60 group-hover:text-primary transition-colors">{tag}</span>
                    <ChevronRight size={16} className="text-white/10 group-hover:translate-x-1 transition-transform" />
                  </li>
                ))}
              </ul>
            </Card>

            <div className="bg-primary/5 border-2 border-primary/20 p-10 rounded-[3rem] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3">
                <Zap className="text-primary active-icon w-8 h-8" /> एक्सपर्ट से पूछें
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "हमारे प्रमाणित वैज्ञानिकों और विशेषज्ञों से सीधे सवाल पूछें और अपनी जिज्ञासा शांत करें।"
              </p>
              <Button className="w-full bg-primary text-black font-black rounded-2xl h-14 shadow-xl">
                विशेषज्ञों की लिस्ट
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
