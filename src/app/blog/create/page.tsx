
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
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
  Type,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { aiAssistedProfileCreation } from '@/ai/flows/ai-assisted-profile-creation';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';

/**
 * Publishing Flow: CreateBlogPage
 * Integrated: Saves social activity to Firestore.
 */
export default function CreateBlogPage() {
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: '',
    videoUrl: '',
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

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
        keywords: [formData.title, 'Bharat Vikas'].filter(Boolean) as string[],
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
    if (!user) return;
    
    setPublishing(true);
    
    const activitiesRef = collection(firestore, 'social_activities');
    const activityData = {
      contributorId: user.uid,
      activityType: formData.videoUrl ? 'video' : 'post',
      title: formData.title,
      contentLinkUrl: formData.videoUrl || '#',
      platform: formData.videoUrl ? 'YouTube' : 'Blog',
      createdAt: new Date().toISOString(),
    };

    addDocumentNonBlocking(activitiesRef, activityData);

    toast({ 
      title: "ब्लॉग पब्लिश हुआ!", 
      description: "आपका वर्किंग ब्लॉग अब लाइव है।" 
    });
    
    setTimeout(() => {
      setPublishing(false);
      router.push('/dashboard');
    }, 1500);
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24 selection:bg-primary selection:text-black">
      <div className="h-3 tiranga-gradient w-full sticky top-0 z-[60]"></div>
      
      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-10 text-center md:text-left">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter glow-text leading-none">
              नया <span className="text-primary italic">वर्किंग ब्लॉग</span>
            </h1>
            <p className="text-white/40 text-2xl italic font-black border-l-8 border-secondary pl-8">
              "अपना दैनिक अनुसंधान और राष्ट्र निर्माण का कार्य साझा करें।"
            </p>
          </div>
          <div className="flex gap-6">
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-16 px-10 font-black gap-3 hover:bg-white/10 text-lg group">
              <Eye className="w-6 h-6 active-icon group-hover:scale-110" /> प्रीव्यू
            </Button>
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-16 px-10 font-black gap-3 hover:bg-white/10 text-lg group">
              <Save className="w-6 h-6 active-icon group-hover:scale-110" /> ड्राफ्ट
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-12">
            <Card className="glass-card border-white/10 rounded-[4rem] p-12 shadow-2xl">
              <div className="space-y-12">
                <div className="space-y-6">
                  <Label className="text-xl font-black flex items-center gap-4 uppercase tracking-widest"><Type className="text-primary w-6 h-6 active-icon" /> शीर्षक (Title)</Label>
                  <Input 
                    placeholder="जैसे: आधुनिक कृषि तकनीक में मेरा शोध"
                    className="h-20 bg-white/5 border-none rounded-[1.5rem] text-2xl font-black placeholder:text-white/10 focus:ring-8 focus:ring-primary/5 transition-all px-8"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Label className="text-xl font-black flex items-center gap-4 uppercase tracking-widest"><FilePlus className="text-primary w-6 h-6 active-icon" /> ब्लॉग कंटेंट</Label>
                    <Button 
                      type="button" 
                      onClick={handleAiRefine}
                      disabled={loading}
                      variant="ghost" 
                      className="text-primary font-black flex items-center gap-3 hover:bg-primary/10 rounded-[1.5rem] px-6 h-12 text-lg animate-pulse"
                    >
                      {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Sparkles className="w-5 h-5 active-icon" /> AI से रिफाइन करें</>}
                    </Button>
                  </div>
                  <Textarea 
                    rows={18}
                    placeholder="यहाँ विस्तार से लिखें... अपना अनुभव, चुनौतियां और समाधान साझा करें।"
                    className="bg-white/5 border-none rounded-[2.5rem] p-10 text-xl leading-relaxed focus:ring-8 focus:ring-primary/5 transition-all scrollbar-hide font-medium italic"
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    required
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-12">
            <Card className="glass-card border-white/10 rounded-[4rem] p-12 space-y-10 shadow-2xl">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4 glow-text">
                <Video className="text-primary active-icon w-10 h-10" /> मीडिया और लिंक
              </h2>
              <div className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-xs font-black text-white/40 uppercase tracking-[0.3em]">यूट्यूब वीडियो लिंक (Optional)</Label>
                  <div className="relative group">
                    <Youtube className="absolute left-5 top-5 h-8 w-8 text-red-600 active-icon" />
                    <Input 
                      placeholder="URL यहाँ डालें" 
                      className="h-16 pl-16 bg-white/5 border-none rounded-2xl text-lg font-bold"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                    />
                  </div>
                </div>
                <div className="p-12 border-4 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center gap-6 text-white/20 hover:border-primary/40 hover:text-primary transition-all cursor-pointer group">
                  <ImageIcon size={60} className="group-hover:scale-110 transition-transform" />
                  <span className="font-black text-lg uppercase tracking-widest">कवर फोटो अपलोड करें</span>
                </div>
              </div>
            </Card>

            <Card className="bg-primary/5 border-4 border-primary/20 rounded-[4rem] p-12 shadow-[0_40px_100px_rgba(7,241,214,0.1)]">
              <div className="flex items-start gap-6 mb-10">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Info className="text-primary w-8 h-8 active-icon" />
                </div>
                <p className="text-lg text-white/60 font-black leading-relaxed italic">
                  "आपका ब्लॉग पब्लिश होने के बाद सीधे लाइव एक्टिविटी फीड और आपके प्रोफाइल पर दिखेगा।"
                </p>
              </div>
              <Button 
                type="submit" 
                disabled={publishing}
                className="w-full h-24 bg-primary text-black font-black text-3xl gap-6 rounded-[2.5rem] shadow-[0_25px_60px_rgba(7,241,214,0.4)] hover:scale-105 active:scale-95 transition-all group"
              >
                {publishing ? <Loader2 className="animate-spin w-10 h-10" /> : <><Send className="fill-current w-10 h-10 group-hover:translate-x-2 transition-transform" /> पब्लिश करें</>}
              </Button>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}
