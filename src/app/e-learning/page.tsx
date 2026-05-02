
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  PlayCircle, 
  GraduationCap, 
  Search, 
  Clock, 
  Star, 
  CheckCircle2, 
  Zap,
  ArrowRight,
  Bookmark,
  Video,
  Loader2
} from 'lucide-react';
import Image from 'next/image';
import { useUser } from '@/firebase';

const COURSES = [
  { id: 1, title: "आधुनिक सौर ऊर्जा तकनीक", instructor: "डॉ. राजेश कुमार", duration: "12 घंटे", rating: 4.9, students: "5K+", img: "https://picsum.photos/seed/solar-course/600/400", category: "Energy" },
  { id: 2, title: "डिजिटल इंडिया: ई-गवर्नेंस", instructor: "अमित वर्मा", duration: "8 घंटे", rating: 4.8, students: "3.2K+", img: "https://picsum.photos/seed/digital-course/600/400", category: "Governance" },
  { id: 3, title: "स्मार्ट कृषि और ड्रोन तकनीक", instructor: "राम सिंह", duration: "15 घंटे", rating: 5.0, students: "2.1K+", img: "https://picsum.photos/seed/agri-course/600/400", category: "Agriculture" },
];

export default function ELearningPage() {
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
            <GraduationCap className="w-4 h-4 mr-2 active-icon" /> कौशल विकास केंद्र
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            ई-लर्निंग <span className="text-primary italic">सेतु</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "राष्ट्र निर्माण के लिए आवश्यक कौशल सीखें - कहीं भी, कभी भी।"
          </p>
        </header>

        <div className="max-w-4xl mx-auto mb-20 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary active-icon w-8 h-8" />
          <Input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="कोर्स या कौशल खोजें..." 
            className="h-24 pl-20 pr-10 bg-white/5 border-2 border-white/10 rounded-[3rem] text-2xl font-bold focus:border-primary transition-all shadow-[0_0_50px_rgba(7,241,214,0.1)]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Featured Courses */}
          <div className="lg:col-span-8 space-y-10">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <PlayCircle className="text-primary active-icon w-8 h-8" /> लोकप्रिय कोर्सेज
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {COURSES.map((course) => (
                <Card key={course.id} className="glass-card border-white/5 rounded-[3rem] overflow-hidden group hover:border-primary/40 transition-all duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <Image 
                      src={course.img} 
                      alt={course.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint="online learning"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <Badge className="absolute top-4 right-4 bg-primary text-black font-black">{course.category}</Badge>
                    <div className="absolute bottom-4 left-6 flex items-center gap-2 text-white/80 font-bold">
                       <PlayCircle size={24} className="text-primary active-icon" /> 24 लेक्चर्स
                    </div>
                  </div>
                  <CardContent className="p-8 space-y-6">
                    <h3 className="text-2xl font-black font-headline group-hover:text-primary transition-colors leading-tight">
                      {course.title}
                    </h3>
                    <div className="flex items-center justify-between text-sm font-bold text-white/40 uppercase tracking-widest">
                      <span>{course.instructor}</span>
                      <span className="flex items-center gap-1 text-yellow-400"><Star size={14} fill="currentColor" /> {course.rating}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-black uppercase text-white/20">
                        <span>प्रगति</span>
                        <span>0%</span>
                      </div>
                      <Progress value={0} className="h-2 bg-white/5" />
                    </div>
                    <Button className="w-full h-14 bg-white text-black font-black rounded-2xl group-hover:bg-primary transition-all gap-3">
                      सीखना शुरू करें <ArrowRight className="w-5 h-5" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Stats & Categories */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <Bookmark className="text-primary active-icon w-8 h-8" /> आपकी लाइब्रेरी
              </h3>
              <div className="space-y-6">
                {[
                  { label: "जारी कोर्सेज", value: "0", icon: <PlayCircle /> },
                  { label: "पूरे किए गए", value: "0", icon: <CheckCircle2 /> },
                  { label: "सर्टिफिकेट्स", value: "0", icon: <Zap /> },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="text-primary active-icon">{stat.icon}</div>
                      <span className="font-bold text-white/60">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-black">{stat.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Video className="text-secondary active-icon w-8 h-8" /> लाइव वेबिनार
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "आगामी रविवार: डॉ. राजेश कुमार के साथ सौर ऊर्जा पर लाइव चर्चा।"
              </p>
              <button className="w-full h-16 bg-secondary text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                रिमाइंडर सेट करें <Clock />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
