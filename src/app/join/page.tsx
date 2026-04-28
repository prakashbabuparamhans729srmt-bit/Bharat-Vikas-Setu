
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { aiAssistedProfileCreation } from '@/ai/flows/ai-assisted-profile-creation';
import { Sparkles, Loader2, Save, Send, UserCircle, Share2, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser, setDocumentNonBlocking } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';

/**
 * Contributor Flow: JoinPage
 * Connected: Directly integrated with Firestore.
 */
export default function JoinPage() {
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    bio: '',
    youtube: '',
    facebook: '',
    instagram: '',
    twitter: '',
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleAiAssist = async () => {
    if (!formData.bio || formData.bio.length < 10) {
      toast({
        variant: "destructive",
        title: "कम जानकारी",
        description: "कृपया AI सुधार के लिए बायो में कुछ तो लिखें (कम से कम 10 अक्षर)।",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await aiAssistedProfileCreation({
        rawText: formData.bio,
        tone: 'professional and enthusiastic',
        keywords: [formData.category, 'India', 'Development'].filter(Boolean) as string[],
      });
      
      setFormData(prev => ({ ...prev, bio: result.generatedText }));
      toast({
        title: "बायो अपडेट किया गया!",
        description: "AI ने आपके बायो को और बेहतर बना दिया है।",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "त्रुटि",
        description: "AI सेवा अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें।",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setSubmitting(true);
    
    const contributorRef = doc(firestore, 'contributors', user.uid);
    const contributorData = {
      id: user.uid,
      name: formData.name,
      bioSummary: formData.bio,
      categoryIds: [formData.category],
      profilePictureUrl: user.photoURL || `https://picsum.photos/seed/${user.uid}/400/400`,
      youtubeUrl: formData.youtube,
      facebookUrl: formData.facebook,
      instagramUrl: formData.instagram,
      twitterUrl: formData.twitter,
      isFeatured: false,
      createdAt: new Date().toISOString(), // Keeping format consistent with schema
    };

    setDocumentNonBlocking(contributorRef, contributorData, { merge: true });
    
    toast({
      title: "सफलता!",
      description: "आपका आवेदन सफलतापूर्वक सबमिट कर दिया गया है।",
    });
    
    setTimeout(() => {
      setSubmitting(false);
      router.push('/dashboard');
    }, 1500);
  };

  if (isUserLoading) return <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white font-black"><Loader2 className="animate-spin w-10 h-10" /></div>;

  return (
    <div className="min-h-screen bg-[#070707] relative overflow-hidden text-white">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-4 py-20 max-w-6xl relative z-10">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-black uppercase tracking-widest">
            <Sparkles className="h-4 w-4 mr-2 active-icon" /> राष्ट्र निर्माण अभियान
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-white glow-text">योगदानकर्ता के रूप में जुड़ें</h1>
          <p className="text-white/50 max-w-3xl mx-auto text-xl leading-relaxed font-bold italic">
            "अपनी विशेषज्ञता और अनुभवों को साझा करें। हमारी उन्नत AI प्रणाली आपकी प्रोफाइल को प्रभावशाली बनाने में मदद करेगी।"
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <Card className="border border-white/10 bg-white/5 rounded-[2.5rem] shadow-2xl backdrop-blur-md">
              <CardHeader className="p-10 pb-5">
                <CardTitle className="font-headline text-3xl text-white flex items-center gap-3">
                  <UserCircle className="text-primary active-icon w-8 h-8" /> मूल जानकारी
                </CardTitle>
                <CardDescription className="text-white/40 text-lg">आपका नाम और वह क्षेत्र जिसमें आप विशेषज्ञता रखते हैं।</CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-5 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-white/70 text-base font-bold">आपका पूरा नाम</Label>
                    <Input 
                      id="name" 
                      placeholder="जैसे: डॉ. राजेश कुमार" 
                      className="h-14 bg-white/5 border-white/10 rounded-2xl text-white focus:ring-primary focus:border-primary transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="category" className="text-white/70 text-base font-bold">क्षेत्र / श्रेणी</Label>
                    <Select onValueChange={(val) => setFormData({...formData, category: val})} required>
                      <SelectTrigger className="h-14 bg-white/5 border-white/10 rounded-2xl text-white">
                        <SelectValue placeholder="श्रेणी चुनें" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#161C21] border-primary/20 text-white rounded-xl">
                        <SelectItem value="science">विज्ञान</SelectItem>
                        <SelectItem value="tech">प्रौद्योगिकी</SelectItem>
                        <SelectItem value="art">कला</SelectItem>
                        <SelectItem value="sports">खेल</SelectItem>
                        <SelectItem value="agriculture">कृषि</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bio" className="text-white/70 text-base font-bold">आपका संक्षिप्त बायो (Bio)</Label>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={handleAiAssist}
                      disabled={loading}
                      className="border-primary/40 text-primary hover:bg-primary hover:text-black rounded-xl gap-2 font-bold px-4 transition-all animate-pulse"
                    >
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 active-icon" />}
                      AI से प्रीमियम बनाएं
                    </Button>
                  </div>
                  <Textarea 
                    id="bio" 
                    rows={8} 
                    placeholder="अपने कार्य, अनुभव और समाज में योगदान के बारे में विस्तार से लिखें..." 
                    className="bg-white/5 border-white/10 rounded-2xl text-white p-6 focus:ring-primary focus:border-primary text-lg"
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    required
                  />
                  <p className="text-xs text-white/30 italic flex items-center gap-2">
                    <Info className="h-3 w-3 text-primary active-icon" /> AI तकनीक आपके बायो को और अधिक पेशेवर बनाने में सक्षम है।
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-white/5 rounded-[2.5rem] shadow-2xl backdrop-blur-md">
              <CardHeader className="p-10 pb-5">
                <CardTitle className="font-headline text-3xl text-white flex items-center gap-3">
                  <Share2 className="text-primary active-icon w-8 h-8" /> सोशल मीडिया एवं ब्लॉग
                </CardTitle>
                <CardDescription className="text-white/40 text-lg">जहाँ लोग आपके काम और उपलब्धियों को विस्तार से देख सकें।</CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-5 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="yt" className="text-white/70 font-bold">यूट्यूब लिंक</Label>
                    <Input id="yt" className="h-14 bg-white/5 border-white/10 rounded-2xl text-white" placeholder="https://youtube.com/@..." value={formData.youtube} onChange={(e) => setFormData({...formData, youtube: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="fb" className="text-white/70 font-bold">फेसबुक लिंक</Label>
                    <Input id="fb" className="h-14 bg-white/5 border-white/10 rounded-2xl text-white" placeholder="https://facebook.com/..." value={formData.facebook} onChange={(e) => setFormData({...formData, facebook: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="insta" className="text-white/70 font-bold">इंस्टाग्राम लिंक</Label>
                    <Input id="insta" className="h-14 bg-white/5 border-white/10 rounded-2xl text-white" placeholder="https://instagram.com/..." value={formData.instagram} onChange={(e) => setFormData({...formData, instagram: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="tw" className="text-white/70 font-bold">ट्विटर / X लिंक</Label>
                    <Input id="tw" className="h-14 bg-white/5 border-white/10 rounded-2xl text-white" placeholder="https://twitter.com/..." value={formData.twitter} onChange={(e) => setFormData({...formData, twitter: e.target.value})} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-10">
            <Card className="border border-primary/20 bg-primary/5 rounded-[2.5rem] shadow-2xl sticky top-28 overflow-hidden">
              <div className="h-2 bg-primary"></div>
              <CardHeader className="p-8">
                <CardTitle className="text-2xl font-headline text-white glow-text">सबमिशन सारांश</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between pb-3 border-b border-white/5">
                    <span className="text-white/50 text-sm">नाम:</span>
                    <span className="font-bold text-white text-sm">{formData.name || '-'}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-white/5">
                    <span className="text-white/50 text-sm">श्रेणी:</span>
                    <span className="font-bold text-primary text-sm uppercase">{formData.category || '-'}</span>
                  </div>
                </div>
                <div className="flex items-start gap-4 pt-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Checkbox id="terms" required className="mt-1 border-primary data-[state=checked]:bg-primary data-[state=checked]:text-black" />
                  <Label htmlFor="terms" className="text-xs text-white/50 leading-relaxed font-medium">
                    मैं पुष्टि करता हूँ कि दी गई सभी जानकारी सत्य है और मैं 'भारत विकास सेतु' की नीतियों का पालन करूँगा।
                  </Label>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button 
                  type="submit" 
                  disabled={submitting}
                  className="w-full h-16 bg-primary text-black hover:bg-primary/90 rounded-2xl font-black text-lg gap-3 shadow-[0_0_25px_rgba(7,241,214,0.3)] transition-all transform hover:scale-105"
                >
                  {submitting ? <Loader2 className="animate-spin" /> : <><Send className="h-5 w-5 fill-current" /> सबमिट करें</>}
                </Button>
              </CardFooter>

              <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-6">
                <h4 className="font-bold text-xl flex items-center gap-3 text-white glow-text leading-tight">
                  <Save className="h-6 w-6 text-primary active-icon" /> प्रमुख लाभ
                </h4>
                <ul className="space-y-5">
                  {[
                    "राष्ट्रीय मंच पर विशेष पहचान",
                    "क्षेत्रीय विशेषज्ञों के साथ नेटवर्किंग",
                    "सरकारी योजनाओं का सीधा लाभ",
                    "प्रभावी 'वर्किंग ब्लॉग' की सुविधा"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-center group text-white/60">
                      <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-all">
                        <span className="text-primary text-xs group-hover:text-black">✓</span>
                      </div>
                      <span className="font-bold text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}
