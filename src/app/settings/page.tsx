
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Settings, Moon, Sun, Monitor, ShieldCheck, Zap, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Switch } from '@/components/ui/switch';
import { useUser } from '@/firebase';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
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
      
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <header className="flex items-center gap-8 mb-16 bg-white/5 p-10 rounded-[3rem] border border-white/5 shadow-2xl">
          <div className="p-6 bg-primary/10 rounded-3xl border-2 border-primary/20">
            <Settings className="h-12 w-12 text-primary active-icon" />
          </div>
          <div>
            <h1 className="text-5xl font-black font-headline tracking-tighter glow-text">सिस्टम सेटिंग्स</h1>
            <p className="text-white/40 font-bold italic uppercase tracking-widest text-xs">National Configuration Center</p>
          </div>
        </header>

        <div className="grid gap-12">
          {/* Appearance Section */}
          <Card className="glass-card rounded-[3.5rem] border-white/5 p-4 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <CardHeader className="p-10">
              <CardTitle className="text-3xl font-black font-headline flex items-center gap-4">
                <Sun className="text-primary active-icon w-8 h-8" /> अपीयरेंस (Appearance)
              </CardTitle>
              <CardDescription className="text-white/40 font-bold text-lg">ऐप का थीम बदलें - डार्क, लाइट या सिस्टम डिफॉल्ट।</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0">
              <RadioGroup value={theme} onValueChange={(val) => setTheme(val as any)} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <RadioGroupItem value="light" id="light" className="peer sr-only" />
                  <Label htmlFor="light" className="flex flex-col items-center justify-between rounded-[2rem] border-4 border-white/5 bg-white/5 p-10 hover:bg-white/10 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all cursor-pointer group">
                    <Sun className="mb-4 h-12 w-12 text-primary group-hover:rotate-45 transition-transform" />
                    <span className="font-black text-xl">लाइट मोड</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                  <Label htmlFor="dark" className="flex flex-col items-center justify-between rounded-[2rem] border-4 border-white/5 bg-white/5 p-10 hover:bg-white/10 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all cursor-pointer group">
                    <Moon className="mb-4 h-12 w-12 text-primary group-hover:-rotate-12 transition-transform" />
                    <span className="font-black text-xl">डार्क मोड</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="system" id="system" className="peer sr-only" />
                  <Label htmlFor="system" className="flex flex-col items-center justify-between rounded-[2rem] border-4 border-white/5 bg-white/5 p-10 hover:bg-white/10 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all cursor-pointer group">
                    <Monitor className="mb-4 h-12 w-12 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-black text-xl">सिस्टम डिफॉल्ट</span>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Privacy & Security Section */}
          <Card className="glass-card rounded-[3.5rem] border-white/5 p-4">
            <CardHeader className="p-10">
              <CardTitle className="text-3xl font-black font-headline flex items-center gap-4">
                <ShieldCheck className="text-secondary active-icon w-8 h-8" /> सुरक्षा एवं गोपनीयता
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-0 space-y-10">
              <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="space-y-1">
                  <p className="font-black text-xl">दो-चरणीय प्रमाणीकरण (2FA)</p>
                  <p className="text-sm text-white/30 font-bold italic">अतिरिक्त सुरक्षा के लिए सक्रिय करें।</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="space-y-1">
                  <p className="font-black text-xl">प्रोफाइल विजिबिलिटी</p>
                  <p className="text-sm text-white/30 font-bold italic">अपनी प्रोफाइल को केवल प्रमाणित विशेषज्ञों को दिखाएं।</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* App Info Footer */}
          <div className="text-center space-y-4 pt-10">
            <div className="flex items-center justify-center gap-4 text-white/20">
              <Zap className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Bharat Vikas Setu v2.0.4</span>
              <Zap className="w-4 h-4" />
            </div>
            <p className="text-white/10 text-xs italic font-medium">डिजिटल इंडिया मिशन के तहत सुरक्षित एवं प्रमाणित</p>
          </div>
        </div>
      </div>
    </div>
  );
}
