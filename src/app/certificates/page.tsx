
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Award, 
  Download, 
  Share2, 
  ShieldCheck, 
  Star, 
  Zap, 
  FileText, 
  Lock,
  ExternalLink,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { useUser } from '@/firebase';

const CERTIFICATES = [
  { id: 1, title: "राष्ट्रीय योगदानकर्ता सम्मान", issueDate: "15 अगस्त 2024", issuer: "भारत विकास सेतु", type: "Platinum", code: "BVS-2024-XP01" },
  { id: 2, title: "विशेषज्ञ परामर्शदाता (विज्ञान)", issueDate: "26 जनवरी 2024", issuer: "विज्ञान प्रसार", type: "Gold", code: "BVS-2024-SCI05" },
];

export default function CertificatesPage() {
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
      
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <header className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 rounded-full uppercase tracking-tighter font-black">
            <Award className="w-4 h-4 mr-2 active-icon" /> डिजिटल उपलब्धियां
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
            पहचान <span className="text-primary italic">वॉलेट</span>
          </h1>
          <p className="text-2xl text-white/40 max-w-2xl mx-auto italic font-bold">
            "आपकी मेहनत और राष्ट्र निर्माण में आपके योगदान का आधिकारिक प्रमाण।"
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Certificate List */}
          <div className="lg:col-span-8 space-y-10">
            <div className="flex items-center justify-between border-b-2 border-white/5 pb-6">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4">
                <FileText className="text-primary active-icon w-8 h-8" /> आपके सर्टिफिकेट्स
              </h2>
              <Badge className="bg-secondary/20 text-secondary uppercase font-black px-4 py-1 rounded-lg">2 उपलब्ध</Badge>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {CERTIFICATES.map((cert) => (
                <Card key={cert.id} className="glass-card border-white/10 rounded-[3rem] p-10 relative overflow-hidden group hover:border-primary/40 transition-all">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -mr-24 -mt-24"></div>
                  
                  <div className="flex flex-col md:flex-row gap-10 items-center">
                    <div className="w-40 h-40 bg-white/5 rounded-3xl border-4 border-primary/20 flex flex-col items-center justify-center relative shadow-2xl group-hover:scale-105 transition-all">
                       <Award className="w-16 h-16 text-primary active-icon mb-2" />
                       <span className="text-[10px] font-black uppercase text-primary/40 tracking-widest">{cert.type}</span>
                    </div>
                    
                    <div className="flex-1 space-y-4 text-center md:text-left">
                      <h3 className="text-3xl font-black group-hover:text-primary transition-colors">{cert.title}</h3>
                      <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-bold text-white/20 uppercase tracking-widest">
                        <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-secondary" /> {cert.issuer}</span>
                        <span className="flex items-center gap-2"><Star size={16} className="text-yellow-400" /> {cert.issueDate}</span>
                      </div>
                      <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-4">
                        <Button className="bg-primary text-black font-black px-8 h-14 rounded-2xl shadow-xl hover:scale-105 transition-all gap-2">
                          <Download className="w-5 h-5 active-icon text-black" /> डाउनलोड PDF
                        </Button>
                        <Button variant="outline" className="border-white/10 bg-white/5 h-14 rounded-2xl px-8 font-black gap-2 hover:bg-white/10">
                          <Share2 className="w-5 h-5 active-icon" /> शेयर करें
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-bold text-white/10 uppercase tracking-[0.2em]">
                    <span>Verification Code: {cert.code}</span>
                    <button className="flex items-center gap-2 hover:text-primary transition-colors uppercase">वेरीफाई करें <ExternalLink size={14} /></button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-10">
            <Card className="bg-primary/5 border-2 border-primary/20 rounded-[3rem] p-10 space-y-8 relative overflow-hidden">
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <h3 className="text-2xl font-black font-headline flex items-center gap-3">
                <Zap className="text-primary active-icon w-8 h-8" /> उपलब्धि स्कोर
              </h3>
              <div className="text-center space-y-2">
                <div className="text-7xl font-black tracking-tighter text-white">850</div>
                <p className="text-sm font-bold text-white/40 uppercase tracking-widest">अगला बैज: राष्ट्र रत्न</p>
              </div>
              <div className="space-y-4">
                <Progress value={85} className="h-3 bg-white/5" />
                <p className="text-[10px] text-center italic text-white/30 font-bold">"150 और पॉइंट्स पाकर नेशनल गोल्ड बैज अनलॉक करें!"</p>
              </div>
            </Card>

            <Card className="glass-card border-white/5 rounded-[3rem] p-10 space-y-6">
              <h3 className="text-2xl font-black font-headline flex items-center gap-3">
                <Lock className="text-primary active-icon w-8 h-8" /> सुरक्षा एवं प्रमाण
              </h3>
              <ul className="space-y-6 text-sm font-bold text-white/50 leading-relaxed italic">
                <li className="flex items-start gap-4">
                  <ChevronRight className="text-primary mt-1 shrink-0" />
                  <span>सभी सर्टिफिकेट्स ब्लॉकचैन पर सुरक्षित हैं और इन्हें दुनिया भर में वेरीफाई किया जा सकता है।</span>
                </li>
                <li className="flex items-start gap-4">
                  <ChevronRight className="text-primary mt-1 shrink-0" />
                  <span>सर्टिफिकेट्स को सोशल मीडिया (LinkedIn, Twitter) पर सीधे शेयर करने की सुविधा।</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
