
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Heart, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Zap, 
  Globe, 
  Star,
  ThumbsUp,
  Smile,
  ShieldCheck,
  Megaphone,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useUser } from '@/firebase';

const SENTIMENT_DATA = [
  { name: 'सकारात्मक', value: 85, color: '#07F1D6' },
  { name: 'सुझाव', value: 10, color: '#FF9933' },
  { name: 'अन्य', value: 5, color: '#138808' },
];

const FEEDBACKS = [
  { id: 1, user: "अमित_01", text: "सोलर पंप योजना से मेरे गाँव की बिजली की समस्या हल हो गई। धन्यवाद!", rating: 5, location: "बिहार" },
  { id: 2, user: "किसान_शक्ति", text: "डिजिटल लाइब्रेरी बच्चों के लिए बहुत उपयोगी है। और कोर्सेज जोड़ें।", rating: 4, location: "राजस्थान" },
  { id: 3, user: "विद्या_मैडम", text: "ई-लर्निंग पोर्टल बहुत ही सरल और प्रभावी है।", rating: 5, location: "उत्तर प्रदेश" },
];

export default function ImpactPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // A to Z Flow Security: Connected to Firebase identity
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleFeedback = () => {
    toast({
      title: "आपका फीडबैक प्राप्त हुआ!",
      description: "राष्ट्र-निर्माण में आपकी भागीदारी के लिए धन्यवाद। हम इसे जल्द ही समीक्षा करेंगे।",
    });
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <Megaphone className="w-4 h-4 mr-2 active-icon" /> जन-भागीदारी एवं प्रभाव
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            इम्पैक्ट <span className="text-primary italic">डैशबोर्ड</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "राष्ट्र की आवाज - देखिए आपका एक छोटा सा प्रयास कैसे भारत को बदल रहा है।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Impact Stats */}
          <div className="lg:col-span-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="glass-card border-white/5 rounded-[3rem] p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                  <Smile className="text-primary active-icon w-8 h-8" /> राष्ट्रीय संतुष्टि दर
                </h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={SENTIMENT_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {SENTIMENT_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#161C21', border: 'none', borderRadius: '15px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  {SENTIMENT_DATA.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-xs font-bold text-white/40 uppercase">{item.name}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="glass-card border-white/5 rounded-[3rem] p-10 relative overflow-hidden group">
                <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                  <TrendingUp className="text-secondary active-icon w-8 h-8" /> वार्षिक प्रगति
                </h3>
                <div className="space-y-10">
                  {[
                    { label: "डिजिटल साक्षरता", val: 89, color: "bg-primary" },
                    { label: "स्वच्छ ऊर्जा", val: 75, color: "bg-secondary" },
                    { label: "ग्रामीण रोजगार", val: 62, color: "bg-orange-500" },
                  ].map((s, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between text-sm font-bold uppercase tracking-widest">
                        <span className="text-white/40">{s.label}</span>
                        <span className="text-white">{s.val}%</span>
                      </div>
                      <Progress value={s.val} className={`h-2 bg-white/5`} />
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <h2 className="text-3xl font-black font-headline flex items-center gap-4 pt-10">
              <MessageSquare className="text-primary active-icon w-8 h-8" /> नागरिकों की प्रतिक्रिया
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {FEEDBACKS.map((f) => (
                <Card key={f.id} className="glass-card border-white/5 rounded-[2rem] p-8 group hover:border-primary/20 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary font-black border border-white/5">
                        {f.user[0]}
                      </div>
                      <div>
                        <p className="font-black text-white">{f.user}</p>
                        <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.2em]">{f.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => <Star key={star} size={12} className={star <= f.rating ? "text-yellow-400 fill-current" : "text-white/10"} />)}
                    </div>
                  </div>
                  <p className="text-lg text-white/60 font-medium italic">"{f.text}"</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Sentiment & Actions */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="bg-primary/5 border-2 border-primary/20 rounded-[3rem] p-10 space-y-8 relative overflow-hidden">
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3">
                <ShieldCheck className="text-primary active-icon w-8 h-8" /> इम्पैक्ट स्कोर
              </h3>
              <div className="text-center space-y-2">
                <div className="text-8xl font-black tracking-tighter text-white">9.2</div>
                <p className="text-sm font-bold text-white/40 uppercase tracking-widest italic">राष्ट्रीय औसत रेटिंग</p>
              </div>
              <Button onClick={handleFeedback} className="w-full h-16 bg-primary text-black font-black rounded-2xl shadow-xl hover:scale-105 transition-all gap-3">
                <ThumbsUp className="fill-current" /> अपना फीडबैक दें
              </Button>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3 text-white">
                <Globe className="text-secondary active-icon w-8 h-8" /> ग्लोबल रैंकिंग
              </h3>
              <p className="text-white/50 text-sm italic font-medium leading-relaxed">
                "भारत डिजिटल समावेशन और सामुदायिक विकास में विश्व स्तर पर तीसरे स्थान पर है।"
              </p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                <span className="text-xs font-black uppercase text-white/40">विश्व रैंक:</span>
                <span className="text-2xl font-black text-secondary">#03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
