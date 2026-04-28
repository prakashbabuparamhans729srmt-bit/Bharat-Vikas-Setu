
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { 
  Box, 
  Database, 
  Zap, 
  Sprout, 
  Stethoscope, 
  Search, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Truck,
  Activity,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const INVENTORY = [
  { id: 1, name: "सोलर पैनल यूनिट्स", category: "Energy", status: "Available", count: 1250, target: 5000, color: "bg-primary", icon: <Zap /> },
  { id: 2, name: "हाइब्रिड बीज किट", category: "Agriculture", status: "In Transit", count: 8900, target: 10000, color: "bg-secondary", icon: <Sprout /> },
  { id: 3, name: "डिजिटल टैबलेट्स (शिक्षा)", category: "Education", status: "Reserved", count: 450, target: 2000, color: "bg-blue-500", icon: <Database /> },
  { id: 4, name: "ग्रामीण मेडिकल किट्स", category: "Health", status: "Available", count: 2100, target: 3000, color: "bg-red-500", icon: <Stethoscope /> },
];

export default function InventoryPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="flex flex-col lg:flex-row items-center justify-between mb-20 gap-10">
          <div className="text-center lg:text-left space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full font-black uppercase">
              <Box className="w-4 h-4 mr-2 active-icon" /> नेशनल रिसोर्स डैशबोर्ड
            </Badge>
            <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text">
              डिजिटल <span className="text-primary italic">इन्वेंटरी</span>
            </h1>
            <p className="text-2xl text-white/40 italic font-bold max-w-xl">
              "राष्ट्र निर्माण के लिए आवश्यक संसाधनों की उपलब्धता और वितरण का लाइव डेटा।"
            </p>
          </div>
          <Button asChild className="h-20 px-10 bg-primary text-black font-black text-2xl gap-4 rounded-3xl shadow-2xl hover:scale-105 transition-all">
            <Link href="/impact">
              <Truck className="w-8 h-8 active-icon text-black" /> सप्लाई ट्रैक करें
            </Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Inventory List */}
          <div className="lg:col-span-8 space-y-10">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4">
                <Activity className="text-primary active-icon w-8 h-8" /> लाइव स्टॉक
              </h2>
              <div className="flex gap-4">
                <Badge className="bg-white/5 text-white/40 uppercase font-black px-4 py-1">सभी श्रेणी</Badge>
                <Badge className="bg-primary/20 text-primary uppercase font-black px-4 py-1">उपलब्ध</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {INVENTORY.map((item) => (
                <Card key={item.id} className="glass-card border-white/5 rounded-[3rem] p-10 relative overflow-hidden group hover:border-primary/40 transition-all">
                  <div className="flex flex-col md:flex-row gap-10">
                    <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center text-primary active-icon border border-white/5 shadow-2xl">
                      {item.icon}
                    </div>
                    
                    <div className="flex-1 space-y-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-3xl font-black group-hover:text-primary transition-colors">{item.name}</h3>
                          <p className="text-white/40 font-bold uppercase tracking-widest text-xs mt-1">{item.category}</p>
                        </div>
                        <Badge className={`${item.status === 'Available' ? 'bg-secondary/20 text-secondary' : 'bg-orange-500/20 text-orange-500'} uppercase font-black text-[10px] tracking-widest px-4 py-1 rounded-lg`}>
                          {item.status}
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-sm font-bold uppercase tracking-tighter">
                          <span className="text-white/20">वितरण प्रगति</span>
                          <span className="text-white">{item.count} / {item.target} यूनिट्स</span>
                        </div>
                        <Progress value={(item.count / item.target) * 100} className="h-3 bg-white/5" />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Alerts & Info */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <AlertCircle className="text-primary active-icon w-8 h-8" /> तत्काल आवश्यकता
              </h3>
              <div className="space-y-6">
                {[
                  { name: "बेंगलुरु अर्बन", req: "500 टैबलेट्स", level: "High" },
                  { name: "पुणे", req: "200 सोलर पंप", level: "Medium" },
                  { name: "इंदौर", req: "1000 बीज किट", level: "High" },
                ].map((req, i) => (
                  <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-red-500/40 transition-all">
                    <p className="font-black text-white">{req.name}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-bold text-white/40 italic">{req.req}</span>
                      <Badge className="bg-red-500 text-white text-[8px] font-black">{req.level}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Database className="text-secondary active-icon w-8 h-8" /> रिसोर्स पार्टनर बनें
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "क्या आप राष्ट्र निर्माण के लिए संसाधन दान या उपलब्ध कराना चाहते हैं?"
              </p>
              <Button asChild className="w-full h-16 bg-secondary text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3">
                <Link href="/join">
                  पार्टनर रजिस्टर <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
