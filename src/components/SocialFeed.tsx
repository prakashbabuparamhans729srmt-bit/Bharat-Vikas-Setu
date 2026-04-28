
'use client';

import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube, Twitter, Facebook, CirclePlay, Heart, MessageSquare, Share2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

/**
 * SocialFeed: Flow Connector
 * Integrated: Fetches live social activities from Firestore.
 */
export function SocialFeed() {
  const firestore = useFirestore();

  const activitiesQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'social_activities'), orderBy('createdAt', 'desc'), limit(5));
  }, [firestore]);

  const { data: activities, isLoading } = useCollection(activitiesQuery);

  if (isLoading) {
    return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-secondary w-16 h-16" /></div>;
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center p-12 bg-white/5 rounded-3xl border border-white/10">
        <p className="text-white/40 font-bold italic">अभी कोई लाइव गतिविधि नहीं है।</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {activities.map((activity: any, idx: number) => (
        <Card key={activity.id} className="group overflow-hidden border-4 border-accent/5 bg-white hover:border-primary/40 transition-all duration-500 shadow-xl rounded-[3rem]">
          <CardContent className="p-0">
            <div className="p-8 flex items-center justify-between gap-6 border-b border-accent/5">
              <div className="flex items-center gap-6">
                <Link href="/contributors">
                  <Avatar className="h-20 w-20 border-4 border-white shadow-xl hover:scale-110 transition-all cursor-pointer">
                    <AvatarImage src={`https://picsum.photos/seed/${activity.contributorId}/80/80`} alt={activity.contributorId} />
                    <AvatarFallback className="bg-accent text-white font-black">{activity.activityType[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Link>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <Link href="/contributors" className="text-2xl font-black text-accent hover:text-primary transition-colors leading-none">
                      @{activity.contributorId.substring(0, 8)}
                    </Link>
                    <span className="text-[10px] font-black text-white bg-secondary px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm animate-pulse">LIVE</span>
                  </div>
                  <p className="text-xs font-bold text-accent/40 flex items-center gap-1 uppercase tracking-widest">
                    {new Date(activity.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="p-4 bg-accent/5 rounded-[1.5rem] group-hover:bg-primary/10 transition-all">
                {activity.platform === 'YouTube' && <Youtube className="text-red-600 h-10 w-10 active-icon" />}
                {activity.platform === 'Twitter' && <Twitter className="text-sky-500 h-10 w-10 active-icon" />}
                {activity.platform === 'Blog' && <MessageSquare className="text-blue-700 h-10 w-10 active-icon" />}
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              <p className="text-xl text-accent/80 font-semibold leading-relaxed italic">"{activity.title}"</p>
              
              <Link href="/gallery">
                <div className="relative h-64 w-full rounded-[2rem] overflow-hidden border-2 border-accent/5 group/img cursor-pointer">
                  <Image 
                    src={`https://picsum.photos/seed/${activity.id}/600/300`} 
                    alt="Activity Post" 
                    width={600}
                    height={300}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover/img:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                     <CirclePlay className="h-20 w-20 text-white active-icon shadow-2xl" />
                  </div>
                </div>
              </Link>

              <div className="flex items-center justify-between pt-4 border-t border-accent/5">
                <div className="flex items-center gap-6 text-sm font-black text-accent/50">
                  <span className="flex items-center gap-2 hover:text-red-500 transition-colors cursor-pointer"><Heart className="h-5 w-5 fill-current active-icon" /> 1.2k</span>
                  <span className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer"><MessageSquare className="h-5 w-5 active-icon" /> 45</span>
                </div>
                <button className="flex items-center gap-2 text-accent/40 hover:text-primary transition-all font-black uppercase text-xs tracking-widest">
                  शेयर करें <Share2 className="h-4 w-4 active-icon" />
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
