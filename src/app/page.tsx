
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Mail, Lock, LogIn, UserPlus, UserCircle, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth, useUser, initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from '@/firebase';

/**
 * Entry Point: LoginPage
 * Fully integrated with Firebase Auth.
 * Connects the A to Z flow starting from identity.
 */
export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // A to Z Flow: Redirect to Home Hub upon successful authentication
  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/home');
    }
  }, [user, isUserLoading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    if (isLogin) {
      initiateEmailSignIn(auth, email, password);
    } else {
      initiateEmailSignUp(auth, email, password);
      // Note: Full profile creation happens in /join flow
    }

    // UX Feedback: Simulate logic wait before auth state listener takes over
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const handleGuestMode = () => {
    initiateAnonymousSignIn(auth);
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#070707] overflow-hidden relative selection:bg-primary selection:text-black">
      {/* Background Neon Effects - Preserve visual style */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -ml-64 -mt-64 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] -mr-64 -mb-64 animate-pulse"></div>

      <div className="lg:w-1/2 p-12 flex flex-col justify-center items-center lg:items-start z-10">
        <div className="bg-white/5 p-8 rounded-[3.5rem] border-2 border-primary/30 shadow-[0_0_50px_rgba(7,241,214,0.2)] mb-12 animate-float">
          <span className="text-9xl drop-shadow-2xl">🇮🇳</span>
        </div>
        <h1 className="text-7xl lg:text-9xl font-black font-headline text-white tracking-tighter leading-none glow-text mb-8 text-center lg:text-left">
          भारत विकास <br />
          <span className="text-primary italic">सेतु</span>
        </h1>
        <p className="text-2xl text-white/50 max-w-xl italic font-bold border-l-8 border-secondary pl-8 mb-16 leading-relaxed">
          "एक राष्ट्र, एक डिजिटल मंच - जो देश के नायकों और विकास की यात्रा को आपस में जोड़ता है।"
        </p>
        
        <div className="grid grid-cols-2 gap-10 w-full max-w-lg">
          <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 text-center backdrop-blur-xl group hover:border-primary/40 transition-all cursor-default">
            <div className="text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">5,234+</div>
            <div className="text-xs uppercase text-white/30 font-black tracking-widest">प्रमाणित कंट्रीब्यूटर्स</div>
          </div>
          <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 text-center backdrop-blur-xl group hover:border-secondary/40 transition-all cursor-default">
            <div className="text-5xl font-black text-secondary mb-2 group-hover:scale-110 transition-transform">12,890+</div>
            <div className="text-xs uppercase text-white/30 font-black tracking-widest">सफल प्रोजेक्ट्स</div>
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 p-6 lg:p-24 flex items-center justify-center z-10">
        <Card className="w-full max-w-xl border-white/10 bg-white/5 backdrop-blur-3xl rounded-[4rem] shadow-[0_80px_150px_rgba(0,0,0,0.7)] overflow-hidden border-t-primary/20">
          <div className="h-3 tiranga-gradient w-full"></div>
          <CardHeader className="p-12 space-y-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-5xl font-headline text-white flex items-center gap-6">
                {isLogin ? <LogIn className="text-primary active-icon w-12 h-12" /> : <UserPlus className="text-primary active-icon w-12 h-12" />}
                {isLogin ? "लॉगिन" : "नया खाता"}
              </CardTitle>
              <ShieldCheck className="text-secondary w-8 h-8 opacity-50" />
            </div>
            <CardDescription className="text-white/40 text-xl font-bold italic">
              {isLogin ? "अपनी राष्ट्र निर्माण यात्रा जारी रखने के लिए प्रवेश करें।" : "भारत विकास सेतु के गौरवशाली अभियान का हिस्सा बनें।"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-12 pt-0 space-y-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {!isLogin && (
                <div className="space-y-3">
                  <label className="text-sm font-black text-white/60 ml-4 uppercase tracking-widest">आपका पूरा नाम</label>
                  <div className="relative group">
                    <UserCircle className="absolute left-5 top-5 h-7 w-7 text-white/20 group-focus-within:text-primary transition-colors" />
                    <Input 
                      placeholder="जैसे: डॉ. राजेश कुमार" 
                      className="h-16 pl-16 bg-white/5 border-white/10 rounded-[1.5rem] text-xl text-white focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required 
                    />
                  </div>
                </div>
              )}
              <div className="space-y-3">
                <label className="text-sm font-black text-white/60 ml-4 uppercase tracking-widest">ईमेल आईडी</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-5 h-7 w-7 text-white/20 group-focus-within:text-primary transition-colors" />
                  <Input 
                    type="email" 
                    placeholder="example@vikassetu.in" 
                    className="h-16 pl-16 bg-white/5 border-white/10 rounded-[1.5rem] text-xl text-white focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-white/60 ml-4 uppercase tracking-widest">पासवर्ड</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-5 h-7 w-7 text-white/20 group-focus-within:text-primary transition-colors" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="h-16 pl-16 bg-white/5 border-white/10 rounded-[1.5rem] text-xl text-white focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>
              
              <Button type="submit" disabled={loading} className="w-full h-20 bg-primary text-black hover:bg-primary/90 rounded-[2rem] font-black text-2xl gap-4 shadow-[0_20px_50px_rgba(7,241,214,0.3)] transition-all hover:scale-[1.02] active:scale-95 group">
                {loading ? <Loader2 className="animate-spin" /> : (isLogin ? "प्रवेश करें" : "खाता बनाएं")}
                {!loading && <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />}
              </Button>
            </form>

            <div className="flex flex-col gap-6">
              <button onClick={() => setIsLogin(!isLogin)} className="text-white/40 hover:text-white font-black uppercase text-xs tracking-[0.2em] transition-colors">
                {isLogin ? "नया खाता बनाना चाहते हैं? यहाँ क्लिक करें" : "पहले से खाता है? लॉगिन करें"}
              </button>
              
              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t-2 border-white/5"></div>
                <span className="flex-shrink mx-6 text-white/20 text-sm font-black uppercase tracking-[0.3em]">अथवा</span>
                <div className="flex-grow border-t-2 border-white/5"></div>
              </div>

              <Button variant="outline" onClick={handleGuestMode} className="w-full h-16 border-white/10 bg-white/5 text-white/60 hover:bg-white/10 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-4 group transition-all">
                <Sparkles className="h-6 w-6 text-primary active-icon group-hover:rotate-12 transition-transform" /> गेस्ट मोड में खोजें
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
