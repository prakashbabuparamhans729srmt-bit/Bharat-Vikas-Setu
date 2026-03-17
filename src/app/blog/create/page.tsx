
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  FilePlus, 
  Sparkles, 
  Video, 
  Image as ImageIcon, 
  Send, 
  Save, 
  Eye, 
  Info,
  Youtube,
  Type
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { aiAssistedProfileCreation } from '@/ai/flows/ai-assisted-profile-creation';

export default function CreateBlogPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: '',
    videoUrl: '',
  });

  const handleAiRefine = async () => {
    if (!formData.content || formData.content.length < 20) {
      toast({ variant: "destructive", title: "कम जानकारी", description: "AI सुधार के लिए कम से कम 20 अक्षर लिखें।" });
      return;
    }
    setLoading(true);
    try {
      const result = await aiAssistedProfileCreation({
        rawText: formData.content,
        tone: 'professional and insightful',
        keywords: [formData.title, 'Bharat Vikas'].filter(Boolean),
      });
      setFormData(prev => ({ ...prev, content: result.generatedText }));
      toast({ title: "कंटेंट अपडेट किया गया!", description: "AI ने आपके लेख को और प्रभावशाली बना दिया है।" });
    } catch (e) {
      toast({ variant: "destructive", title: "त्रुटि", description: "AI सेवा अभी व्यस्त है।" });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "ब्लॉग पब्लिश हुआ!", description: "आपका वर्किंग ब्लॉग अब लाइव है और राष्ट्र के लोग इसे देख सकते हैं।" });
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter glow-text">
              नया <span className="text-primary italic">वर्किंग ब्लॉग</span> लिखें
            </h1>
            <p className="text-white/40 text-xl italic font-bold">
              "अपना दैनिक अनुसंधान और विकास कार्य साझा करें।"
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-14 px-8 font-black gap-2 hover:bg-white/10">
              <Eye className="w-5 h-5 active-icon" /> प्रीव्यू
            </Button>
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-14 px-8 font-black gap-2 hover:bg-white/10">
              <Save className="w-5 h-5 active-icon" /> ड्राफ्ट
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <Card className="glass-card border-white/10 rounded-[3rem] p-10">
              <div className="space-y-10">
                <div className="space-y-4">
                  <Label className="text-lg font-black flex items-center gap-3"><Type className="text-primary w-5 h-5" /> शीर्षक (Title)</Label>
                  <Input 
                    placeholder="जैसे: आधुनिक कृषि तकनीक में मेरा शोध"
                    className="h-16 bg-white/5 border-none rounded-2xl text-xl font-bold placeholder:text-white/10 focus:ring-4 focus:ring-primary/10 transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-black flex items-center gap-3"><FilePlus className="text-primary w-5 h-5" /> ब्लॉग कंटेंट</Label>
                    <Button 
                      type="button" 
                      onClick={handleAiRefine}
                      disabled={loading}
                      variant="ghost" 
                      className="text-primary font-black flex items-center gap-2 hover:bg-primary/10 rounded-xl"
                    >
                      {loading ? "AI सोच रहा है..." : <><Sparkles className="w-4 h-4 active-icon" /> AI से रिफाइन करें</>}
                    </Button>
                  </div>
                  <Textarea 
                    rows={15}
                    placeholder="यहाँ विस्तार से लिखें..."
                    className="bg-white/5 border-none rounded-3xl p-8 text-lg leading-relaxed focus:ring-4 focus:ring-primary/10 transition-all"
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    required
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <Card className="glass-card border-white/10 rounded-[3rem] p-10 space-y-8">
              <h2 className="text-2xl font-black font-headline flex items-center gap-3">
                <Video className="text-primary active-icon w-8 h-8" /> वीडियो एवं मीडिया
              </h2>
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-sm font-bold text-white/40 uppercase tracking-widest">यूट्यूब लिंक (Optional)</Label>
                  <div className="relative">
                    <Youtube className="absolute left-4 top-4 h-6 w-6 text-red-600" />
                    <Input 
                      placeholder="URL यहाँ डालें" 
                      className="h-14 pl-12 bg-white/5 border-none rounded-2xl"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                    />
                  </div>
                </div>
                <div className="p-8 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center gap-4 text-white/20 hover:border-primary/40 hover:text-primary transition-all cursor-pointer">
                  <ImageIcon size={40} />
                  <span className="font-bold text-sm">कवर फोटो अपलोड करें</span>
                </div>
              </div>
            </Card>

            <Card className="bg-primary/5 border-2 border-primary/20 rounded-[3rem] p-10">
              <div className="flex items-start gap-4 mb-8">
                <Info className="text-primary w-6 h-6 mt-1" />
                <p className="text-sm text-white/60 font-medium leading-relaxed italic">
                  "आपका ब्लॉग पब्लिश होने के बाद सीधे लाइव एक्टिविटी फीड में दिखेगा।"
                </p>
              </div>
              <Button type="submit" className="w-full h-20 bg-primary text-black font-black text-2xl gap-4 rounded-3xl shadow-[0_20px_50px_rgba(7,241,214,0.3)] hover:scale-105 transition-all">
                <Send className="fill-current w-8 h-8" /> पब्लिश करें
              </Button>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}
