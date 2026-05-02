
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Video, MapPin, Users, Clock, ArrowRight, Sparkles, Megaphone, Loader2 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { useUser } from '@/firebase';

const UPCOMING_EVENTS = [
  { id: 1, title: "राष्ट्रीय सौर ऊर्जा वेबिनार", date: "25 अगस्त 2024", time: "11:00 AM", type: "Online", host: "डॉ. राजेश कुमार", icon: <Video /> },
  { id: 2, title: "कृषि विज्ञान मेला - 2024", date: "28 अगस्त 2024", time: "10:00 AM", type: "On-ground", location: "पुणे, महाराष्ट्र", icon: <MapPin /> },
  { id: 3, title: "डिजिटल इंडिया वर्कशॉप", date: "02 सितंबर 2024", time: "02:00 PM", type: "Online", host: "अमित वर्मा", icon: <Video /> },
];

export default function EventsPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [date, setDate] = useState<Date | undefined>(new Date());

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
            <Megaphone className="w-4 h-4 mr-2 active-icon" /> राष्ट्रव्यापी कार्यक्रम
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            इवेंट्स <span className="text-primary italic">कैलेंडर</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "विकास की गति में शामिल हों - आगामी कार्यक्रमों और वेबिनार से जुड़ें।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Calendar Section */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="glass-card border-white/5 rounded-[3rem] p-8">
              <h2 className="text-2xl font-black font-headline mb-6 flex items-center gap-3">
                <CalendarIcon className="text-primary active-icon w-8 h-8" /> तिथि चुनें
              </h2>
              <div className="flex justify-center bg-white/5 rounded-3xl p-4">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border-none text-white"
                />
              </div>
            </Card>

            <Card className="bg-primary/5 border-2 border-primary/20 p-10 rounded-[3rem] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline text-white flex items-center gap-3">
                <Sparkles className="text-primary active-icon" /> अपना इवेंट जोड़ें
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "क्या आप भी कोई विकास वेबिनार या मीटअप आयोजित कर रहे हैं? यहाँ लिस्ट करें।"
              </p>
              <Button asChild className="w-full h-14 bg-primary text-black font-black rounded-2xl shadow-xl hover:scale-105 transition-all">
                <Link href="/join">लिस्टिंग शुरू करें</Link>
              </Button>
            </Card>
          </div>

          {/* Event Listings */}
          <div className="lg:col-span-8 space-y-10">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <Clock className="text-primary active-icon w-8 h-8" /> आगामी कार्यक्रम
            </h2>
            
            <div className="space-y-8">
              {UPCOMING_EVENTS.map((event) => (
                <Card key={event.id} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div className="flex gap-8">
                      <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-primary active-icon border border-white/5 shadow-2xl group-hover:scale-110 transition-transform">
                        {event.icon}
                      </div>
                      <div className="space-y-2">
                        <Badge className={`${event.type === 'Online' ? 'bg-secondary/20 text-secondary' : 'bg-orange-500/20 text-orange-500'} uppercase font-black text-[10px] tracking-widest`}>
                          {event.type}
                        </Badge>
                        <h3 className="text-3xl font-black group-hover:text-primary transition-colors leading-tight">{event.title}</h3>
                        <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-white/20 uppercase tracking-widest">
                          <span className="flex items-center gap-2"><CalendarIcon size={14} /> {event.date}</span>
                          <span className="flex items-center gap-2"><Clock size={14} /> {event.time}</span>
                          <span className="flex items-center gap-2"><Users size={14} /> {event.host || event.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button asChild className="bg-white text-black font-black px-10 h-14 rounded-2xl group-hover:bg-primary transition-all flex items-center gap-3">
                      <Link href="/join">
                        रजिस्टर करें <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
