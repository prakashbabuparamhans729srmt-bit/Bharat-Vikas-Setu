
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  BarChart3, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Award, 
  Clock, 
  ChevronRight, 
  Zap,
  Star,
  Settings,
  Share2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

/**
 * Dashboard: The Heart of Contributor Activity
 * Connectivity: Redirects to Login if session is not active.
 */
export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    // A to Z Flow Security: Ensure only logged in users see the dashboard
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/');
    }
  }, [router]);

  const stats = [
    { label: "कुल व्यूज", value: "45.2K", icon: <BarChart3 />, color: "text-primary" },
    { label: "फोलोअर्स", value: "1,280", icon: <Users />, color: "text-secondary" },
    { label: "वर्किंग ब्लॉग्स", value: "24", icon: <FileText />, color: "text-orange-500" },
    { label: "एंगेजमेंट", value: "89%", icon: <Zap />, color: "text-yellow-400" },
  ];

  const recentBlogs = [
    { id: 1, title: "सौर ऊर्जा तकनीकों में नया अनुसंधान", date: "2 दिन पहले", status: "Published", views: "1.2K" },
    { id: 2, title: "ग्रामीण भारत के लिए किफायती सिंचाई", date: "5 दिन पहले", status: "Published", views: "890" },
    { id: 3, title: "शिक्षा में डिजिटल क्रांति का प्रभाव", date: "1 सप्ताह पहले", status: "Draft", views: "0" },
  ];

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-12">
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-8">
            <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image src="https://picsum.photos/seed/user1/200/200" alt="User" fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-4xl font-black font-headline tracking-tighter glow-text">नमस्ते, डॉ. राजेश!</h1>
              <p className="text-white/40 font-bold italic">वरिष्ठ वैज्ञानिक | नई दिल्ली</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-14 px-8 font-black gap-2 hover:bg-white/10">
              <Share2 className="w-5 h-5 active-icon" /> प्रोफाइल शेयर करें
            </Button>
            <Button asChild className="bg-primary text-black rounded-2xl h-14 px-8 font-black gap-2 hover:bg-primary/90 shadow-2xl">
              <Link href="/settings">
                <Settings className="w-5 h-5 active-icon text-black" /> सेटिंग्स
              </Link>
            </Button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, idx) => (
            <Card key={idx} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} active-icon`}>
                  {stat.icon}
                </div>
                <TrendingUp className="text-secondary w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-4xl font-black tracking-tighter mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Recent Activity */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4">
                <FileText className="text-primary active-icon" /> हालिया वर्किंग ब्लॉग्स
              </h2>
              <Link href="/blog/create" className="text-primary font-black uppercase text-xs tracking-widest hover:underline">
                नया लिखें +
              </Link>
            </div>
            
            <div className="space-y-6">
              {recentBlogs.map((blog) => (
                <div key={blog.id} className="glass-card border-white/5 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-xl font-black group-hover:text-primary transition-colors">{blog.title}</h3>
                    <div className="flex items-center gap-4 text-xs font-bold text-white/20 uppercase tracking-widest justify-center md:justify-start">
                      <span className="flex items-center gap-1"><Clock size={14} /> {blog.date}</span>
                      <span className="flex items-center gap-1"><BarChart3 size={14} /> {blog.views} व्यूज</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge className={blog.status === 'Published' ? 'bg-secondary/20 text-secondary' : 'bg-yellow-500/20 text-yellow-500'}>
                      {blog.status}
                    </Badge>
                    <Button variant="ghost" size="icon" className="text-white/20 hover:text-primary transition-colors">
                      <ChevronRight />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-4 space-y-12">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h2 className="text-2xl font-black font-headline mb-6 flex items-center gap-3">
                <Award className="text-primary active-icon w-8 h-8" /> उपलब्धियां
              </h2>
              <ul className="space-y-6">
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                    <Star className="text-primary group-hover:text-black w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-black text-sm">प्रमाणित विशेषज्ञ</p>
                    <p className="text-xs text-white/40">विज्ञान एवं अनुसंधान</p>
                  </div>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                    <Zap className="text-primary group-hover:text-black w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-black text-sm">10K+ क्लब</p>
                    <p className="text-xs text-white/40">प्रभावशाली योगदानकर्ता</p>
                  </div>
                </li>
              </ul>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6">
              <h2 className="text-2xl font-black font-headline flex items-center gap-3">
                <MessageSquare className="text-secondary active-icon w-8 h-8" /> नया फीडबैक
              </h2>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "@kisan_bhai ने आपके सौर ऊर्जा अनुसंधान पर कमेंट किया है।"
              </p>
              <Button asChild className="w-full bg-secondary text-white font-black rounded-2xl h-14 hover:bg-secondary/90 shadow-xl">
                <Link href="/impact">सभी कमेंट्स देखें</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
