
"use client";

import { useTheme } from '@/context/ThemeContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Settings, Moon, Sun, Monitor, Bell, Shield, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-primary/10 rounded-2xl">
          <Settings className="h-8 w-8 text-primary active-icon" />
        </div>
        <h1 className="text-5xl font-black font-headline text-accent dark:text-white tracking-tighter">सेटिंग्स (Settings)</h1>
      </div>

      <div className="grid gap-10">
        {/* Appearance Section */}
        <Card className="glass-card rounded-[3rem] border-white/10">
          <CardHeader className="p-10">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <Sun className="text-primary" /> अपीयरेंस (Appearance)
            </CardTitle>
            <CardDescription className="text-lg">ऐप का थीम बदलें - डार्क, लाइट या सिस्टम।</CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-0">
            <RadioGroup defaultValue={theme} onValueChange={(val) => setTheme(val as any)} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <RadioGroupItem value="light" id="light" className="peer sr-only" />
                <Label htmlFor="light" className="flex flex-col items-center justify-between rounded-2xl border-2 border-white/5 bg-white/5 p-6 hover:bg-white/10 peer-data-[state=checked]:border-primary transition-all cursor-pointer">
                  <Sun className="mb-3 h-8 w-8 text-primary" />
                  <span className="font-bold">लाइट मोड</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                <Label htmlFor="dark" className="flex flex-col items-center justify-between rounded-2xl border-2 border-white/5 bg-white/5 p-6 hover:bg-white/10 peer-data-[state=checked]:border-primary transition-all cursor-pointer">
                  <Moon className="mb-3 h-8 w-8 text-primary" />
                  <span className="font-bold">डार्क मोड</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="system" id="system" className="peer sr-only" />
                <Label htmlFor="system" className="flex flex-col items-center justify-between rounded-2xl border-2 border-white/5 bg-white/5 p-6 hover:bg-white/10 peer-data-[state=checked]:border-primary transition-all cursor-pointer">
                  <Monitor className="mb-3 h-8 w-8 text-primary" />
                  <span className="font-bold">सिस्टम डिफॉल्ट</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Notifications & Other Placeholder Settings */}
        <Card className="glass-card rounded-[3rem] border-white/10 opacity-50">
          <CardHeader className="p-10">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <Bell className="text-primary" /> अन्य सेटिंग्स
            </CardTitle>
            <CardDescription>नोटिफिकेशन, सुरक्षा और अन्य सेटिंग्स जल्द आ रही हैं।</CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-0 space-y-6">
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <span className="font-bold">ईमेल नोटिफिकेशन</span>
              <div className="w-12 h-6 bg-white/10 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <span className="font-bold">प्राइवेसी लॉक</span>
              <div className="w-12 h-6 bg-white/10 rounded-full"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
