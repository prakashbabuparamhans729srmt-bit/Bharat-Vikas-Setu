
"use client";

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, Facebook, Instagram, Twitter, MapPin, Calendar, Award, BookOpen, MessageSquare, UserCheck, Star, Zap, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function ContributorProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  // Fetch dynamic profile from Firestore
  const docRef = useMemoFirebase(() => {
    return doc(firestore, 'contributors', id);
  }, [firestore, id]);
  
  const { data: profile, isLoading } = useDoc(docRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isLoading || isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex flex-col items-center justify-center text-white">
        <Loader2 className="w-16 h-16 text-primary animate-spin mb-6" />
        <p className="text-2xl font-black italic animate-pulse">प्रोफाइल तैयार की जा रही है...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#070707] flex flex-col items-center justify-center text-white p-10 text-center">
        <h1 className="text-6xl font-black mb-6">404</h1>
        <p className="text-2xl font-bold italic text-white/40 mb-10">माफ़ करें, यह कंट्रीब्यूटर अभी उपलब्ध नहीं है।</p>
        <Button onClick={() => router.push('/contributors')} className="bg-primary text-black h-16 px-10 rounded-2xl font-black">वापस जाएँ</Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Profile Info */}
          <div className="lg:col-span-4 space-y-10">
            <div className="relative aspect-square w-full overflow-hidden rounded-[3rem] border-4 border-white/5 shadow-[0_0_50px_rgba(7,241,214,0.1)] group">
              <Image 
                src={profile.profilePictureUrl || "https://picsum.photos/seed/default/600/600"} 
                alt={profile.name} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
                data-ai-hint="portrait"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            
            <Card className="border border-white/10 bg-white/5 rounded-[2.5rem] shadow-2xl backdrop-blur-xl">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl font-headline text-white flex items-center gap-2">
                  <Star className="text-primary active-icon w-5 h-5" /> संपर्क एवं सोशल
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="flex items-center gap-4 text-white/60 group">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary/20 transition-all">
                    <MapPin size={20} className="text-primary active-icon" />
                  </div>
                  <span className="font-bold">भारत</span>
                </div>
                <div className="flex items-center gap-4 text-white/60 group">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary/20 transition-all">
                    <Calendar size={20} className="text-primary active-icon" />
                  </div>
                  <span className="font-bold">सदस्यता: {profile.createdAt ? new Date(profile.createdAt).getFullYear() : '2024'}</span>
                </div>
                <div className="pt-6 grid grid-cols-4 gap-4">
                  {[
                    { icon: <Youtube />, link: profile.youtubeUrl },
                    { icon: <Twitter />, link: profile.twitterUrl },
                    { icon: <Facebook />, link: profile.facebookUrl },
                    { icon: <Instagram />, link: profile.instagramUrl }
                  ].map((social, idx) => (
                    social.link && (
                      <Link key={idx} href={social.link} target="_blank" className="w-full aspect-square flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl hover:bg-primary hover:text-black hover:scale-110 transition-all active-icon">
                        {social.icon}
                      </Link>
                    )
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-8 space-y-16">
            <header className="space-y-6">
              <Badge className="bg-primary text-black font-black px-6 py-2 rounded-xl text-sm border-none shadow-lg uppercase tracking-widest">
                {profile.categoryIds ? profile.categoryIds[0] : 'योगदानकर्ता'}
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold font-headline text-white mb-4 tracking-tighter leading-none glow-text">
                {profile.name}
              </h1>
              <p className="text-2xl text-primary font-bold tracking-tight glow-text flex items-center gap-3 uppercase">
                <Zap className="h-6 w-6 active-icon" /> प्रमाणित विशेषज्ञ
              </p>
            </header>

            <section className="space-y-8 glass-card p-10 rounded-[3rem] border border-white/10">
              <h2 className="text-3xl font-bold font-headline text-white flex items-center gap-4 border-l-4 border-primary pl-6">
                परिचय
              </h2>
              <p className="text-xl leading-relaxed text-white/60 font-medium italic">
                "{profile.bioSummary}"
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-8 glass-card p-10 rounded-[3rem]">
                <h2 className="text-2xl font-bold font-headline text-white flex items-center gap-3">
                  <Award className="text-primary active-icon w-8 h-8" /> मुख्य उपलब्धियां
                </h2>
                <ul className="space-y-4">
                  {["राष्ट्रीय योगदान सम्मान", "क्षेत्रीय विशेषज्ञता प्रमाण", "प्रभावशाली सक्रियता"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 p-5 bg-white/5 border border-white/5 rounded-[1.5rem] group hover:border-primary/40 transition-all">
                      <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-all glow-border shadow-primary"></div>
                      <span className="text-white/80 font-bold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div id="blog" className="space-y-8 glass-card p-10 rounded-[3rem] flex flex-col scroll-mt-32">
                <h2 className="text-2xl font-bold font-headline text-white flex items-center gap-3">
                  <BookOpen className="text-primary active-icon w-8 h-8" /> वर्किंग ब्लॉग
                </h2>
                <p className="text-base text-white/50 leading-relaxed">
                  हालिया गतिविधियां, अनुसंधान की प्रगति और विकास कार्य का लाइव अपडेट यहाँ देखें।
                </p>
                <div className="mt-auto pt-6">
                  <Button asChild className="w-full h-16 rounded-2xl bg-white text-black hover:bg-primary transition-all font-black text-lg gap-3">
                    <Link href="/gallery">
                      ब्लॉग देखें <BookOpen className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            <section className="bg-primary/5 p-12 rounded-[4rem] border border-primary/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              <h2 className="text-4xl font-bold font-headline text-white mb-6 glow-text">जुड़ें और प्रेरित हों</h2>
              <p className="text-white/50 text-xl mb-10 max-w-2xl leading-relaxed">
                {profile.name} जैसे अनुभवी योगदानकर्ताओं के साथ सीधे संवाद करें और भारत को आत्मनिर्भर बनाने में अपना सक्रिय योगदान दें।
              </p>
              <div className="flex flex-wrap gap-6">
                 <Button className="bg-primary text-black hover:bg-primary/90 px-12 h-16 rounded-2xl font-extrabold text-lg flex items-center gap-3 shadow-2xl">
                   <UserCheck className="h-6 w-6 fill-current" /> फॉलो करें
                 </Button>
                 <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/5 px-12 h-16 rounded-2xl font-extrabold text-lg flex items-center gap-3">
                   <Link href="/consultation">
                     <MessageSquare className="h-6 w-6 active-icon" /> मैसेज भेजें
                   </Link>
                 </Button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
