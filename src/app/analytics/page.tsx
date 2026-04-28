
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Map, 
  Zap, 
  Activity, 
  Globe, 
  Award, 
  Target,
  ArrowUpRight,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const DATA_DISTRICT = [
  { name: 'विज्ञान', value: 400 },
  { name: 'कृषि', value: 300 },
  { name: 'प्रौद्योगिकी', value: 300 },
  { name: 'शिक्षा', value: 200 },
];

const DATA_GROWTH = [
  { month: 'जनवरी', progress: 40 },
  { month: 'फरवरी', progress: 55 },
  { month: 'मार्च', progress: 75 },
  { month: 'अप्रैल', progress: 90 },
];

const COLORS = ['#FF9933', '#FFFFFF', '#138808', '#07F1D6'];

export default function AnalyticsPage() {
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
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <Activity className="w-4 h-4 mr-2 active-icon" /> राष्ट्र की प्रगति
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            विकास <span className="text-primary italic">डैशबोर्ड</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "डेटा के माध्यम से देखिए कैसे भारत बदल रहा है - जिले से लेकर राष्ट्र तक।"
          </p>
        </header>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { label: "कुल सक्रिय प्रोजेक्ट्स", value: "12,890", icon: <Target />, color: "text-primary" },
            { label: "राज्यों की भागीदारी", value: "28/28", icon: <Globe />, color: "text-secondary" },
            { label: "डिजिटल साक्षरता दर", value: "89.4%", icon: <Zap />, color: "text-yellow-400" },
          ].map((stat, idx) => (
            <Card key={idx} className="glass-card border-white/5 rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-primary/40 transition-all">
              <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 ${stat.color} active-icon`}>
                {stat.icon}
              </div>
              <div className="text-5xl font-black tracking-tighter mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
              <ArrowUpRight className="absolute top-8 right-8 text-white/10 group-hover:text-primary transition-colors" />
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Charts */}
          <div className="lg:col-span-8 space-y-10">
            <Card className="glass-card border-white/5 rounded-[3rem] p-10">
              <CardHeader className="p-0 mb-10">
                <CardTitle className="text-3xl font-black font-headline flex items-center gap-4">
                  <TrendingUp className="text-primary active-icon" /> क्षेत्र-वार प्रगति (Sectoral Growth)
                </CardTitle>
                <CardDescription className="text-white/40 font-bold">विभिन्न क्षेत्रों में डिजिटल योगदान का प्रतिशत।</CardDescription>
              </CardHeader>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DATA_DISTRICT}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} fontWeight="bold" />
                    <YAxis stroke="#ffffff40" fontSize={12} fontWeight="bold" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#161C21', border: '1px solid #ffffff10', borderRadius: '15px' }}
                      itemStyle={{ color: '#07F1D6', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="value" fill="#07F1D6" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="glass-card border-white/5 rounded-[3rem] p-10">
              <CardHeader className="p-0 mb-10">
                <CardTitle className="text-3xl font-black font-headline flex items-center gap-4">
                  <Activity className="text-secondary active-icon" /> मासिक प्रगति ट्रैकर
                </CardTitle>
              </CardHeader>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DATA_GROWTH}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="month" stroke="#ffffff40" fontSize={12} />
                    <YAxis stroke="#ffffff40" fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="progress" stroke="#FF9933" strokeWidth={4} dot={{ r: 6, fill: '#FF9933' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10">
              <h2 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                <Map className="text-primary active-icon w-8 h-8" /> टॉप परफॉर्मिंग जिले
              </h2>
              <div className="space-y-6">
                {[
                  { name: "बेंगलुरु अर्बन", state: "कर्नाटक", score: "98%" },
                  { name: "पुणे", state: "महाराष्ट्र", score: "95%" },
                  { name: "इंदौर", state: "मध्य प्रदेश", score: "92%" },
                  { name: "गांधीनगर", state: "गुजरात", score: "90%" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-primary/40 transition-all">
                    <div>
                      <p className="font-black text-white">{item.name}</p>
                      <p className="text-xs text-white/40 uppercase font-bold">{item.state}</p>
                    </div>
                    <Badge className="bg-primary text-black font-black">{item.score}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-secondary/10 border-2 border-secondary/20 rounded-[3rem] p-10 text-center space-y-6">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border-2 border-secondary animate-pulse">
                <Award className="text-secondary w-10 h-10 active-icon" />
              </div>
              <h3 className="text-2xl font-black font-headline text-white">अगला जिला आपका?</h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "अपने जिले के विकास कार्यों को यहाँ जोड़ें और इसे राष्ट्रीय रैंकिंग में ऊपर ले जाएँ।"
              </p>
              <button onClick={() => router.push('/impact')} className="w-full h-14 bg-secondary text-white font-black rounded-2xl hover:bg-secondary/90 transition-all shadow-xl">
                डेटा सबमिट करें
              </button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
