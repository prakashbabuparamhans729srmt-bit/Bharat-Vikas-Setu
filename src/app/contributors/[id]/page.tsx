import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, Facebook, Instagram, Twitter, MapPin, Calendar, Award, BookOpen } from 'lucide-react';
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

export default async function ContributorProfile({ params }: { params: { id: string } }) {
  const { id } = await params;
  const data = CONTRIBUTORS_DATA[id] || CONTRIBUTORS_DATA["1"];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Profile Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
            <Image 
              src={data.imageUrl} 
              alt={data.name} 
              fill 
              className="object-cover" 
              data-ai-hint="portrait"
            />
          </div>
          
          <Card className="border-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-headline">संपर्क एवं सोशल</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-primary" />
                <span>{data.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar size={18} className="text-primary" />
                <span>सदस्यता: {data.joined}</span>
              </div>
              <div className="pt-4 grid grid-cols-4 gap-2">
                <Link href={data.socials.youtube || "#"} className="w-full aspect-square flex items-center justify-center bg-muted rounded-lg hover:bg-primary hover:text-white transition-all"><Youtube size={20} /></Link>
                <Link href={data.socials.twitter || "#"} className="w-full aspect-square flex items-center justify-center bg-muted rounded-lg hover:bg-primary hover:text-white transition-all"><Twitter size={20} /></Link>
                <Link href={data.socials.facebook || "#"} className="w-full aspect-square flex items-center justify-center bg-muted rounded-lg hover:bg-primary hover:text-white transition-all"><Facebook size={20} /></Link>
                <Link href={data.socials.instagram || "#"} className="w-full aspect-square flex items-center justify-center bg-muted rounded-lg hover:bg-primary hover:text-white transition-all"><Instagram size={20} /></Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-2 space-y-12">
          <header>
            <Badge className="bg-secondary mb-4">{data.category}</Badge>
            <h1 className="text-5xl font-bold font-headline text-navy mb-4 tracking-tight">{data.name}</h1>
            <p className="text-xl text-muted-foreground font-medium">{data.role}</p>
          </header>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold font-headline border-b-2 border-primary w-fit pb-2">परिचय</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {data.bio}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-headline border-b-2 border-primary w-fit pb-2 flex items-center gap-2">
                <Award className="text-primary" /> उपलब्धियां
              </h2>
              <ul className="space-y-3">
                {data.achievements.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg text-sm font-medium">
                    <span className="text-primary">●</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-headline border-b-2 border-primary w-fit pb-2 flex items-center gap-2">
                <BookOpen className="text-primary" /> वर्किंग ब्लॉग
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                हालिया गतिविधियां और विकास कार्य।
              </p>
              <Button className="w-full bg-navy hover:bg-navy/90" variant="default">
                ब्लॉग देखें
              </Button>
            </div>
          </section>

          <section className="bg-primary/5 p-8 rounded-[2rem] border-2 border-primary/10">
            <h2 className="text-2xl font-bold font-headline text-navy mb-4">जुड़ें और प्रेरित हों</h2>
            <p className="text-muted-foreground mb-6">
              डॉ. राजेश कुमार जैसे योगदानकर्ताओं के साथ संवाद करें और भारत को आत्मनिर्भर बनाने में अपना योगदान दें।
            </p>
            <div className="flex gap-4">
               <Button className="bg-primary hover:bg-primary/90">फॉलो करें</Button>
               <Button variant="outline">मैसेज भेजें</Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}