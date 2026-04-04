
"use client";

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, Facebook, Instagram, Twitter, MapPin, Calendar, Award, BookOpen, MessageSquare, UserCheck, Star, Zap } from 'lucide-react';
import Link from 'next/link';

// In a real app, this would be fetched from a DB
const CONTRIBUTORS_DATA: any = {
  "1": {
    name: "डॉ. राजेश कुमार",
    role: "वरिष्ठ वैज्ञानिक एवं शोधकर्ता",
    category: "विज्ञान",
    location: "नई दिल्ली, भारत",
    joined: "जनवरी 2023",
    imageUrl: "https://picsum.photos/seed/dr-rajesh/600/600",
    bio: "डॉ. राजेश कुमार ने पिछले 15 वर्षों से वैकल्पिक ऊर्जा के क्षेत्र में उल्लेखनीय कार्य किया है। उनके शोध ने ग्रामीण भारत में सस्ती सौर ऊर्जा तकनीकों को पहुँचाने में महत्वपूर्ण भूमिका निभाई है। वह वर्तमान में 'हर घर सौर' मिशन के सलाहकार हैं।",
    achievements: ["पद्म श्री 2021", "राष्ट्रीय विज्ञान पुरस्कार", "100+ शोध पत्र प्रकाशित"],
    socials: { youtube: "#", twitter: "#", facebook: "#", instagram: "#" }
  },
  "2": {
    name: "नेहा शर्मा",
    role: "एयरोस्पेस इंजीनियर",
    category: "प्रौद्योगिकी",
    location: "बैंगलोर, भारत",
    joined: "मार्च 2024",
    imageUrl: "https://picsum.photos/seed/neha-sharma/600/600",
    bio: "नेहा शर्मा इसरो की 'गगनयान' टीम का हिस्सा रही हैं। उनकी विशेषज्ञता रॉकेट प्रपल्शन सिस्टम में है। वह युवा लड़कियों को STEM शिक्षा की ओर प्रोत्साहित करने के लिए कई वर्कशॉप्स आयोजित करती हैं।",
    achievements: ["युवा वैज्ञानिक पुरस्कार", "Innovation Medal 2023"],
    socials: { youtube: "#", twitter: "#", instagram: "#" }
  }
};

export default function ContributorProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const data = CONTRIBUTORS_DATA[id] || CONTRIBUTORS_DATA["1"];

  useEffect(() => {
    // A to Z Flow Security: Ensure session continuity
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/');
    }
  }, [router]);

  return (
    <div className="bg-background min-h-screen pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Profile Info */}
          <div className="lg:col-span-4 space-y-10">
            <div className="relative aspect-square w-full overflow-hidden rounded-[3rem] border-4 border-white/5 shadow-[0_0_50px_rgba(7,241,214,0.1)] group">
              <Image 
                src={data.imageUrl} 
                alt={data.name} 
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
                  <span className="font-bold">{data.location}</span>
                </div>
                <div className="flex items-center gap-4 text-white/60 group">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-primary/20 transition-all">
                    <Calendar size={20} className="text-primary active-icon" />
                  </div>
                  <span className="font-bold">सदस्यता: {data.joined}</span>
                </div>
                <div className="pt-6 grid grid-cols-4 gap-4">
                  {[
                    { icon: <Youtube />, link: data.socials.youtube },
                    { icon: <Twitter />, link: data.socials.twitter },
                    { icon: <Facebook />, link: data.socials.facebook },
                    { icon: <Instagram />, link: data.socials.instagram }
                  ].map((social, idx) => (
                    social.link && (
                      <Link key={idx} href={social.link || "#"} className="w-full aspect-square flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl hover:bg-primary hover:text-black hover:scale-110 transition-all active-icon">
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
              <Badge className="bg-primary text-black font-black px-6 py-2 rounded-xl text-sm border-none shadow-lg">
                {data.category}
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold font-headline text-white mb-4 tracking-tighter leading-none glow-text">
                {data.name}
              </h1>
              <p className="text-2xl text-primary font-bold tracking-tight glow-text flex items-center gap-3 uppercase">
                <Zap className="h-6 w-6 active-icon" /> {data.role}
              </p>
            </header>

            <section className="space-y-8 glass-card p-10 rounded-[3rem] border border-white/10">
              <h2 className="text-3xl font-bold font-headline text-white flex items-center gap-4 border-l-4 border-primary pl-6">
                परिचय
              </h2>
              <p className="text-xl leading-relaxed text-white/60 font-medium italic">
                "{data.bio}"
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-8 glass-card p-10 rounded-[3rem]">
                <h2 className="text-2xl font-bold font-headline text-white flex items-center gap-3">
                  <Award className="text-primary active-icon w-8 h-8" /> मुख्य उपलब्धियां
                </h2>
                <ul className="space-y-4">
                  {data.achievements.map((item: string, idx: number) => (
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
                {data.name} जैसे अनुभवी योगदानकर्ताओं के साथ सीधे संवाद करें और भारत को आत्मनिर्भर बनाने में अपना सक्रिय योगदान दें।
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
