
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  UserCheck, 
  FileCheck, 
  Settings, 
  BarChart3, 
  Activity, 
  Bell, 
  Lock,
  Eye,
  CheckCircle2,
  XCircle,
  Database,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const PENDING_TASKS = [
  { id: 1, type: "Blog Approval", title: "सौर ऊर्जा अनुसंधान", user: "@dr_rajesh", date: "10:30 AM" },
  { id: 2, type: "New Contributor", title: "नेहा शर्मा (ISRO)", user: "@neha_sharma", date: "11:45 AM" },
  { id: 3, type: "Funding Project", title: "गाँव डिजिटल लाइब्रेरी", user: "@bVS_official", date: "01:20 PM" },
];

export default function AdminPage() {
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
      
      <div className="container mx-auto px-4 py-12">
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 bg-white/5 p-10 rounded-[3rem] border border-white/5">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center border-2 border-primary/20 shadow-2xl">
              <Lock className="text-primary active-icon w-10 h-10" />
            </div>
            <div>
              <h1 className="text-4xl font-black font-headline tracking-tighter glow-text flex items-center gap-3">
                एडमिन <span className="text-primary italic">कंट्रोल रूम</span>
              </h1>
              <p className="text-white/40 font-bold italic uppercase tracking-widest text-xs">National Management Center</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-14 px-8 font-black gap-2 hover:bg-white/10">
              <Bell className="w-5 h-5 active-icon" /> 12 अलर्ट्स
            </Button>
            <Button onClick={() => router.push('/settings')} className="bg-primary text-black rounded-2xl h-14 px-8 font-black gap-2 hover:bg-primary/90">
              <Settings className="w-5 h-5 active-icon text-black" /> सिस्टम सेटिंग्स
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { label: "कुल यूजर्स", val: "1.2M", icon: <UserCheck />, color: "text-primary" },
            { label: "पेंडिंग अप्रूवल", val: "45", icon: <ShieldAlert />, color: "text-red-500" },
            { label: "एक्टिव प्रोजेक्ट्स", val: "12,890", icon: <FileCheck />, color: "text-secondary" },
            { label: "डेटा हेल्थ", val: "99.9%", icon: <Database />, color: "text-blue-500" },
          ].map((stat, i) => (
            <Card key={i} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
              <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 ${stat.color} active-icon`}>{stat.icon}</div>
              <div className="text-4xl font-black tracking-tighter mb-2">{stat.val}</div>
              <div className="text-xs font-bold text-white/30 uppercase tracking-widest">{stat.label}</div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Approval Queue */}
          <div className="lg:col-span-8 space-y-8">
            <h2 className="text-3xl font-black font-headline flex items-center gap-4">
              <Activity className="text-primary active-icon" /> पेंडिंग अप्रूवल लिस्ट
            </h2>
            <div className="space-y-6">
              {PENDING_TASKS.map((task) => (
                <div key={task.id} className="glass-card border-white/5 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                  <div className="flex gap-6 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary font-black border border-white/5 uppercase text-xs">
                      {task.type[0]}
                    </div>
                    <div className="space-y-1">
                      <Badge className="bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest">{task.type}</Badge>
                      <h3 className="text-xl font-black group-hover:text-primary transition-colors">{task.title}</h3>
                      <p className="text-xs text-white/30 font-bold italic">{task.user} • {task.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-white/20 hover:text-primary transition-colors"><Eye /></Button>
                    <Button size="icon" className="bg-secondary/20 text-secondary hover:bg-secondary hover:text-white rounded-xl"><CheckCircle2 /></Button>
                    <Button size="icon" className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-xl"><XCircle /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Access */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <BarChart3 className="text-primary active-icon w-8 h-8" /> सिस्टम हेल्थ
              </h3>
              <ul className="space-y-6">
                {[
                  { label: "सर्वर लोड", val: "12%", color: "text-secondary" },
                  { label: "API रिक्वेस्ट", val: "1.5M/day", color: "text-primary" },
                  { label: "डेटाबेस सिंक", val: "सफल", color: "text-secondary" },
                ].map((item, i) => (
                  <li key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-white/40 font-bold uppercase text-xs tracking-widest">{item.label}</span>
                    <span className={`font-black ${item.color}`}>{item.val}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="bg-accent/10 border-2 border-accent/20 p-10 rounded-[3rem] space-y-6">
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Lock className="text-accent active-icon w-8 h-8" /> सिक्योरिटी ऑडिट
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "सिस्टम पूरी तरह से सुरक्षित है और आखिरी ऑडिट 2 घंटे पहले हुआ था।"
              </p>
              <Button className="w-full bg-accent text-white font-black rounded-2xl h-14 hover:bg-accent/90 shadow-xl">
                रिपोर्ट देखें
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
