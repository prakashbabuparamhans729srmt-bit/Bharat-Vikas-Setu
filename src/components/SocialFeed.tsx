
'use client';

import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube, Twitter, Facebook, CirclePlay, Heart, MessageSquare, Share2 } from 'lucide-react';
import Link from 'next/link';

const ACTIVITIES = [
  {
    user: "@kisan_bhai",
    action: "ने नई फसल तकनीक पर एक एडवांस वीडियो साझा किया।",
    time: "अभी-अभी",
    type: "youtube",
    avatar: "https://picsum.photos/seed/kb/80/80",
    engagement: "12.5k लाइक्स • 450 कमेंट्स",
    postImg: "https://picsum.photos/seed/post1/600/300"
  },
  {
    user: "@scientist_rajesh",
    action: "का नया सौर ऊर्जा अनुसंधान पत्र राष्ट्रीय स्तर पर चर्चा में है।",
    time: "5 घंटे पहले",
    type: "twitter",
    avatar: "https://picsum.photos/seed/sr/80/80",
    engagement: "5.4k रिट्वीट्स • 2.1k लाइक्स",
    postImg: "https://picsum.photos/seed/post2/600/300"
  },
  {
    user: "@artist_priya",
    action: "की 'मिट्टी की महक' कला प्रदर्शनी अब लाइव है।",
    time: "8 घंटे पहले",
    type: "facebook",
    avatar: "https://picsum.photos/seed/ap/80/80",
    engagement: "1.2k शेयर्स • 890 लाइक्स",
    postImg: "https://picsum.photos/seed/post3/600/300"
  }
];

/**
 * SocialFeed: Flow Connector
 * Connects the live feed activities back to the gallery or contributor profiles.
 */
export function SocialFeed() {
  return (
    <div className="space-y-10">
      {ACTIVITIES.map((activity, idx) => (
        <Card key={idx} className="group overflow-hidden border-4 border-accent/5 bg-white hover:border-primary/40 transition-all duration-500 shadow-xl rounded-[3rem]">
          <CardContent className="p-0">
            <div className="p-8 flex items-center justify-between gap-6 border-b border-accent/5">
              <div className="flex items-center gap-6">
                <Link href="/contributors">
                  <Avatar className="h-20 w-20 border-4 border-white shadow-xl hover:scale-110 transition-all cursor-pointer">
                    <AvatarImage src={activity.avatar} alt={activity.user} />
                    <AvatarFallback className="bg-accent text-white font-black">{activity.user[1].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Link>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <Link href="/contributors" className="text-2xl font-black text-accent hover:text-primary transition-colors leading-none">
                      {activity.user}
                    </Link>
                    <span className="text-[10px] font-black text-white bg-secondary px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm animate-pulse">LIVE</span>
                  </div>
                  <p className="text-xs font-bold text-accent/40 flex items-center gap-1 uppercase tracking-widest">{activity.time}</p>
                </div>
              </div>
              <div className="p-4 bg-accent/5 rounded-[1.5rem] group-hover:bg-primary/10 transition-all">
                {activity.type === 'youtube' && <Youtube className="text-red-600 h-10 w-10 active-icon" />}
                {activity.type === 'twitter' && <Twitter className="text-sky-500 h-10 w-10 active-icon" />}
                {activity.type === 'facebook' && <Facebook className="text-blue-700 h-10 w-10 active-icon" />}
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              <p className="text-xl text-accent/80 font-semibold leading-relaxed italic">"{activity.action}"</p>
              
              <Link href="/gallery">
                <div className="relative h-64 w-full rounded-[2rem] overflow-hidden border-2 border-accent/5 group/img cursor-pointer">
                  <Image 
                    src={activity.postImg} 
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
                  <span className="flex items-center gap-2 hover:text-red-500 transition-colors cursor-pointer"><Heart className="h-5 w-5 fill-current active-icon" /> {activity.engagement.split('•')[0]}</span>
                  <span className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer"><MessageSquare className="h-5 w-5 active-icon" /> {activity.engagement.split('•')[1]}</span>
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
