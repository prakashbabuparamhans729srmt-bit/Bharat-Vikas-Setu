
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Video, 
  Calendar, 
  Clock, 
  UserCheck, 
  Star, 
  Zap, 
  ShieldCheck, 
  MessageSquare,
  ArrowRight,
  Camera,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

const EXPERTS = [
  { id: 1, name: "डॉ. राजेश कुमार", role: "वरिष्ठ सौर ऊर्जा वैज्ञानिक", rating: 4.9, reviews: 120, availability: "कल, 10:00 AM", img: "https://picsum.photos/seed/dr-rajesh/200/200" },
  { id: 2, name: "नेहा शर्मा", role: "एयरोस्पेस इंजीनियर (ISRO)", rating: 5.0, reviews: 85, availability: "आज, 04:00 PM", img: "https://picsum.photos/seed/neha/200/200" },
  { id: 3, name: "राम सिंह", role: "कृषि विशेषज्ञ", rating: 4.8, reviews: 210, availability: "सोमवार, 11:00 AM", img: "https://picsum.photos/seed/farmer/200/200" },
];

export default function ConsultationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const [selectedExpert, setSelectedExpert] = useState<number | null>(null);

  useEffect(() => {
    // A to Z Flow Security: Connected to Firebase identity
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleBooking = (name: string) => {
    toast({
      title: "बुकिंग अनुरोध प्राप्त हुआ!",
      description: `${name} के साथ आपकी मीटिंग का विवरण जल्द ही ईमेल पर भेजा जाएगा।`,
    });
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <Video className="w-4 h-4 mr-2 active-icon" /> राष्ट्र के विशेषज्ञों से सीधा संवाद
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            परामर्श <span className="text-primary italic">सेतु</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "वीडियो कॉल के जरिए सीधे विशेषज्ञों से जुड़ें और अपनी जिज्ञासा शांत करें।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Expert List */}
          <div className="lg:col-span-8 space-y-10">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <UserCheck className="text-primary active-icon w-8 h-8" /> उपलब्ध विशेषज्ञ
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EXPERTS.map((expert) => (
                <Card key={expert.id} className={`glass-card border-white/5 rounded-[3rem] p-8 group hover:border-primary/40 transition-all ${selectedExpert === expert.id ? 'border-primary ring-2 ring-primary/20' : ''}`} onClick={() => setSelectedExpert(expert.id)}>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-primary/20">
                      <Avatar className="w-full h-full">
                        <AvatarImage src={expert.img} />
                        <AvatarFallback>{expert.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{expert.name}</h3>
                      <p className="text-sm text-white/40 font-bold italic">{expert.role}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span className="text-white/20 uppercase tracking-widest flex items-center gap-2"><Star size={14} className="text-yellow-400" /> रेटिंग</span>
                      <span className="text-primary">{expert.rating} ({expert.reviews}+)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span className="text-white/20 uppercase tracking-widest flex items-center gap-2"><Clock size={14} className="text-secondary" /> उपलब्धता</span>
                      <span className="text-secondary">{expert.availability}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleBooking(expert.name)}
                    className="w-full h-14 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-primary hover:text-black transition-all group/btn"
                  >
                    <Video className="mr-2 group-hover/btn:animate-pulse active-icon" /> स्लॉट बुक करें
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <ShieldCheck className="text-primary active-icon w-8 h-8" /> सुरक्षित परामर्श
              </h3>
              <ul className="space-y-6">
                {[
                  { text: "100% प्रमाणित विशेषज्ञ", icon: <UserCheck className="text-primary" /> },
                  { text: "एन्ड-टू-एन्ड एन्क्रिप्टेड कॉल", icon: <ShieldCheck className="text-primary" /> },
                  { text: "24/7 टेक्निकल सपोर्ट", icon: <Clock className="text-primary" /> },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-white/60 font-bold group">
                    <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary/20 transition-all">{item.icon}</div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Camera className="text-secondary active-icon w-8 h-8" /> कैमरा चेक करें
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "मीटिंग से पहले अपने ऑडियो और वीडियो की जाँच यहाँ कर सकते हैं।"
              </p>
              <button className="w-full h-16 bg-secondary text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                टेस्ट रन करें <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
