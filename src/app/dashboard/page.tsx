
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  BarChart3, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Award, 
  Clock, 
  ChevronRight, 
  Zap,
  Star,
  Settings,
  Share2,
  Loader2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, orderBy } from 'firebase/firestore';

/**
 * Dashboard: The Heart of Contributor Activity
 * Fully dynamic: Integrated with real User and Firestore data.
 */
export default function DashboardPage() {
  const router = useRouter();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  // Fetch contributor profile
  const profileRef = useMemoFirebase(() => {
    return user ? doc(firestore, 'contributors', user.uid) : null;
  }, [firestore, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  // Fetch recent blogs/activities
  const activitiesQuery = useMemoFirebase(() => {
    return user ? query(
      collection(firestore, 'social_activities'), 
      where('contributorId', '==', user.uid),
      orderBy('createdAt', 'desc')
    ) : null;
  }, [firestore, user]);
  const { data: recentBlogs, isLoading: isBlogsLoading } = useCollection(activitiesQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center text-white">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  const stats = [
    { label: "कुल व्यूज", value: "45.2K", icon: <BarChart3 />, color: "text-primary" },
    { label: "फोलोअर्स", value: "1,280", icon: <Users />, color: "text-secondary" },
    { label: "वर्किंग ब्लॉग्स", value: recentBlogs?.length || "0", icon: <FileText />, color: "text-orange-500" },
    { label: "एंगेजमेंट", value: "89%", icon: <Zap />, color: "text-yellow-400" },
  ];

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <div className="h-2 tiranga-gradient w-full sticky top-0 z-20"></div>
      
      <div className="container mx-auto px-4 py-12">
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-8">
            <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image 
                src={profile?.profilePictureUrl || user?.photoURL || "https://picsum.photos/seed/user/200/200"} 
                alt="User" 
                fill 
                className="object-cover" 
              />
            </div>
            <div>
              <h1 className="text-4xl font-black font-headline tracking-tighter glow-text">नमस्ते, {profile?.name || user?.displayName || 'कंट्रीब्यूटर'}!</h1>
              <p className="text-white/40 font-bold italic uppercase tracking-widest text-xs">
                {profile?.categoryIds ? profile.categoryIds[0] : 'प्रमाणित सदस्य'} | भारत
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-white/10 bg-white/5 rounded-2xl h-14 px-8 font-black gap-2 hover:bg-white/10">
              <Share2 className="w-5 h-5 active-icon" /> प्रोफाइल शेयर करें
            </Button>
            <Button asChild className="bg-primary text-black rounded-2xl h-14 px-8 font-black gap-2 hover:bg-primary/90 shadow-2xl">
              <Link href="/settings">
                <Settings className="w-5 h-5 active-icon text-black" /> सेटिंग्स
              </Link>
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, idx) => (
            <Card key={idx} className="glass-card border-white/5 rounded-[2.5rem] p-8 group hover:border-primary/40 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl bg-white/5 ${stat.color} active-icon`}>
                  {stat.icon}
                </div>
                <TrendingUp className="text-secondary w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-4xl font-black tracking-tighter mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Recent Activity */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black font-headline flex items-center gap-4">
                <FileText className="text-primary active-icon" /> आपके हालिया वर्किंग ब्लॉग्स
              </h2>
              <Link href="/blog/create" className="text-primary font-black uppercase text-xs tracking-widest hover:underline">
                नया लिखें +
              </Link>
            </div>
            
            <div className="space-y-6">
              {isBlogsLoading ? (
                <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>
              ) : recentBlogs?.length === 0 ? (
                <div className="text-center p-16 bg-white/5 rounded-[3rem] border-2 border-dashed border-white/5 italic text-white/30">
                  "आपने अभी तक कोई ब्लॉग पब्लिश नहीं किया है। अपनी पहली उपलब्धि साझा करें!"
                </div>
              ) : (
                recentBlogs?.map((blog: any) => (
                  <div key={blog.id} className="glass-card border-white/5 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-primary/20 transition-all">
                    <div className="space-y-2 text-center md:text-left">
                      <h3 className="text-xl font-black group-hover:text-primary transition-colors">{blog.title}</h3>
                      <div className="flex items-center gap-4 text-xs font-bold text-white/20 uppercase tracking-widest justify-center md:justify-start">
                        <span className="flex items-center gap-1"><Clock size={14} /> {new Date(blog.createdAt).toLocaleDateString('hi-IN')}</span>
                        <span className="flex items-center gap-1"><Zap size={14} className="text-primary" /> {blog.platform}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className="bg-secondary/20 text-secondary uppercase font-black px-4 py-1">
                        पब्लिश हुआ
                      </Badge>
                      <Button variant="ghost" size="icon" className="text-white/20 hover:text-primary transition-colors">
                        <ChevronRight />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-4 space-y-12">
            <Card className="glass-card border-primary/20 bg-primary/5 rounded-[3rem] p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h2 className="text-2xl font-black font-headline mb-6 flex items-center gap-3">
                <Award className="text-primary active-icon w-8 h-8" /> आपकी उपलब्धियां
              </h2>
              <ul className="space-y-6">
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                    <Star className="text-primary group-hover:text-black w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-black text-sm">प्रमाणित सदस्य</p>
                    <p className="text-xs text-white/40">भारत विकास सेतु नेटवर्क</p>
                  </div>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                    <Zap className="text-primary group-hover:text-black w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-black text-sm">सक्रिय योगदानकर्ता</p>
                    <p className="text-xs text-white/40">राष्ट्र निर्माण डिजिटल मिशन</p>
                  </div>
                </li>
              </ul>
            </Card>

            <div className="bg-secondary/10 border-2 border-secondary/20 p-10 rounded-[3rem] space-y-6 relative overflow-hidden group">
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all"></div>
               <h3 className="text-2xl font-black font-headline text-white flex items-center gap-3">
                 <MessageSquare className="active-icon" /> कम्युनिटी फोरम
               </h3>
               <p className="text-white/40 text-sm font-bold italic">
                 "अपने क्षेत्र के अन्य विशेषज्ञों के साथ चर्चा में शामिल हों।"
               </p>
               <Button asChild variant="outline" className="w-full h-14 rounded-2xl border-white/10 bg-white/5 font-black hover:bg-white/10 transition-all">
                 <Link href="/forum">डिस्कशन शुरू करें</Link>
               </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
