"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { aiAssistedProfileCreation } from '@/ai/flows/ai-assisted-profile-creation';
import { Sparkles, Loader2, Save, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function JoinPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    bio: '',
    youtube: '',
    facebook: '',
    instagram: '',
    twitter: '',
  });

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
    toast({
      title: "सफलता!",
      description: "आपका आवेदन सफलतापूर्वक सबमिट कर दिया गया है। हम जल्द ही आपसे संपर्क करेंगे।",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-navy mb-4">योगदानकर्ता के रूप में जुड़ें</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          अपनी विशेषज्ञता और अनुभवों को साझा करें। हमारी AI टीम आपकी प्रोफाइल को प्रभावशाली बनाने में मदद करेगी।
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card className="border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">मूल जानकारी</CardTitle>
              <CardDescription>आपका नाम और वह क्षेत्र जिसमें आप योगदान दे रहे हैं।</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">आपका पूरा नाम</Label>
                  <Input 
                    id="name" 
                    placeholder="जैसे: डॉ. राजेश कुमार" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">क्षेत्र / श्रेणी</Label>
                  <Select onValueChange={(val) => setFormData({...formData, category: val})} required>
                    <SelectTrigger>
                      <SelectValue placeholder="श्रेणी चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="science">विज्ञान</SelectItem>
                      <SelectItem value="tech">प्रौद्योगिकी</SelectItem>
                      <SelectItem value="art">कला</SelectItem>
                      <SelectItem value="sports">खेल</SelectItem>
                      <SelectItem value="agriculture">कृषि</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="bio">आपका संक्षिप्त बायो (Bio)</Label>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAiAssist}
                    disabled={loading}
                    className="text-primary hover:text-primary-foreground hover:bg-primary gap-2"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    AI से बेहतर बनाएं
                  </Button>
                </div>
                <Textarea 
                  id="bio" 
                  rows={6} 
                  placeholder="अपने कार्य और योगदान के बारे में लिखें..." 
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  required
                />
                <p className="text-[10px] text-muted-foreground">AI आपके द्वारा लिखे गए टेक्स्ट को और अधिक पेशेवर बनाने में मदद करेगा।</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">सोशल मीडिया एवं वर्किंग ब्लॉग</CardTitle>
              <CardDescription>जहाँ लोग आपके काम को विस्तार से देख सकें।</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="yt">यूट्यूब लिंक</Label>
                  <Input id="yt" placeholder="https://youtube.com/@..." value={formData.youtube} onChange={(e) => setFormData({...formData, youtube: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fb">फेसबुक लिंक</Label>
                  <Input id="fb" placeholder="https://facebook.com/..." value={formData.facebook} onChange={(e) => setFormData({...formData, facebook: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insta">इंस्टाग्राम लिंक</Label>
                  <Input id="insta" placeholder="https://instagram.com/..." value={formData.instagram} onChange={(e) => setFormData({...formData, instagram: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tw">ट्विटर / X लिंक</Label>
                  <Input id="tw" placeholder="https://twitter.com/..." value={formData.twitter} onChange={(e) => setFormData({...formData, twitter: e.target.value})} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-2 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg font-headline">सबमिशन सारांश</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex justify-between pb-2 border-b">
                <span className="text-muted-foreground">नाम:</span>
                <span className="font-bold">{formData.name || '-'}</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="text-muted-foreground">श्रेणी:</span>
                <span className="font-bold">{formData.category || '-'}</span>
              </div>
              <div className="flex items-start gap-2 pt-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-xs leading-normal">
                  मैं पुष्टि करता हूँ कि दी गई सभी जानकारी सत्य है और मैं प्लेटफॉर्म की नीतियों का पालन करूँगा।
                </Label>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 gap-2 h-12">
                <Send className="h-4 w-4" /> सबमिट करें
              </Button>
            </CardFooter>
          </Card>

          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h4 className="font-bold mb-3 flex items-center gap-2 text-navy">
              <Save className="h-4 w-4" /> क्यों जुड़ें?
            </h4>
            <ul className="text-xs space-y-3 text-muted-foreground">
              <li className="flex gap-2">✅ राष्ट्रीय मंच पर पहचान</li>
              <li className="flex gap-2">✅ अन्य विशेषज्ञों के साथ नेटवर्किंग</li>
              <li className="flex gap-2">✅ सरकारी योजनाओं की जानकारी</li>
              <li className="flex gap-2">✅ 'वर्किंग ब्लॉग' के माध्यम से इम्पैक्ट</li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}