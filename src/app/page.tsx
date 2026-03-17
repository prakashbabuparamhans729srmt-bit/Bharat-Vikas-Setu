
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Mail, Lock, LogIn, UserPlus, UserCircle, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      localStorage.setItem('isLoggedIn', 'true');
      toast({
        title: isLogin ? "स्वागत है!" : "खाता बनाया गया!",
        description: "भारत विकास सेतु में आपका स्वागत है।",
      });
      router.push('/home');
    }, 1500);
  };

  const handleGuestMode = () => {
    toast({
      title: "गेस्ट मोड चालू",
      description: "आप सीमित फीचर्स के साथ आगे बढ़ रहे हैं।",
    });
    router.push('/home');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#070707] overflow-hidden relative">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -ml-64 -mt-64"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -mr-64 -mb-64"></div>

      {/* Left: Branding */}
      <div className="lg:w-1/2 p-12 flex flex-col justify-center items-center lg:items-start z-10">
        <div className="bg-white/5 p-6 rounded-[3rem] border-2 border-primary/20 shadow-2xl mb-10 animate-float">
          <span className="text-8xl">🇮🇳</span>
        </div>
        <h1 className="text-6xl lg:text-8xl font-black font-headline text-white tracking-tighter leading-tight glow-text mb-6">
          भारत विकास <br />
          <span className="text-primary italic">सेतु</span>
        </h1>
        <p className="text-2xl text-white/50 max-w-md italic font-bold border-l-4 border-secondary pl-6 mb-12">
          "एक राष्ट्र, एक डिजिटल मंच - जो देश के नायकों और विकास को जोड़ता है।"
        </p>
        
        <div className="grid grid-cols-2 gap-6 w-full max-w-md">
          <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
            <div className="text-3xl font-black text-primary">5,234+</div>
            <div className="text-xs uppercase text-white/30 font-bold">कंट्रीब्यूटर्स</div>
          </div>
          <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
            <div className="text-3xl font-black text-secondary">12,890+</div>
            <div className="text-xs uppercase text-white/30 font-bold">प्रोजेक्ट्स</div>
          </div>
        </div>
      </div>

      {/* Right: Auth Form */}
      <div className="lg:w-1/2 p-6 lg:p-24 flex items-center justify-center z-10">
        <Card className="w-full max-w-lg border-white/10 bg-white/5 backdrop-blur-2xl rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="h-2 tiranga-gradient"></div>
          <CardHeader className="p-10 space-y-2">
            <CardTitle className="text-4xl font-headline text-white flex items-center gap-4">
              {isLogin ? <LogIn className="text-primary active-icon" /> : <UserPlus className="text-primary active-icon" />}
              {isLogin ? "लॉगिन करें" : "नया खाता"}
            </CardTitle>
            <CardDescription className="text-white/40 text-lg italic">
              {isLogin ? "अपनी यात्रा जारी रखने के लिए लॉगिन करें।" : "राष्ट्र निर्माण अभियान का हिस्सा बनें।"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-0 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-2">पूरा नाम</label>
                  <div className="relative">
                    <UserCircle className="absolute left-4 top-4 h-6 w-6 text-white/20" />
                    <Input placeholder="आपका नाम" className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl text-white focus:ring-primary transition-all" required />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">ईमेल आईडी</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-4 h-6 w-6 text-white/20" />
                  <Input type="email" placeholder="example@gmail.com" className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl text-white focus:ring-primary transition-all" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-2">पासवर्ड</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 h-6 w-6 text-white/20" />
                  <Input type="password" placeholder="••••••••" className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl text-white focus:ring-primary transition-all" required />
                </div>
              </div>
              
              <Button type="submit" disabled={loading} className="w-full h-16 bg-primary text-black hover:bg-primary/90 rounded-2xl font-black text-xl gap-3 shadow-2xl transition-all hover:scale-[1.02]">
                {loading ? "प्रोसेसिंग..." : (isLogin ? "प्रवेश करें" : "खाता बनाएं")}
                {!loading && <ArrowRight />}
              </Button>
            </form>

            <div className="flex flex-col gap-4">
              <Button variant="ghost" onClick={() => setIsLogin(!isLogin)} className="text-white/40 hover:text-white font-bold">
                {isLogin ? "नया खाता बनाना चाहते हैं? साइन-अप" : "पहले से खाता है? लॉगिन करें"}
              </Button>
              
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-4 text-white/20 text-xs font-bold uppercase">अथवा</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              <Button variant="outline" onClick={handleGuestMode} className="w-full h-14 border-white/10 bg-white/5 text-white/60 hover:bg-white/10 rounded-2xl font-bold flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-primary" /> गेस्ट मोड में देखें
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
