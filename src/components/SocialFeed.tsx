import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube, Twitter, Facebook, PlayCircle, Activity, ExternalLink, Heart, MessageSquare } from 'lucide-react';

const ACTIVITIES = [
  {
    user: "@kisan_bhai",
    action: "ने नई फसल तकनीक वीडियो डाला",
    time: "2h ago",
    type: "youtube",
    avatar: "https://picsum.photos/seed/kb/40/40",
    engagement: "1.2k likes • 45 comments"
  },
  {
    user: "@scientist_rajesh",
    action: "का नया शोध वायरल",
    time: "5h ago",
    type: "twitter",
    avatar: "https://picsum.photos/seed/sr/40/40",
    engagement: "5.4k retweets • 890 likes"
  },
  {
    user: "@artist_priya",
    action: "की प्रदर्शनी लाइव",
    time: "8h ago",
    type: "facebook",
    avatar: "https://picsum.photos/seed/ap/40/40",
    engagement: "230 shares • 156 likes"
  }
];

export function SocialFeed() {
  return (
    <div className="space-y-6">
      {ACTIVITIES.map((activity, idx) => (
        <Card key={idx} className="group overflow-hidden border-accent/5 bg-white hover:border-primary/40 transition-all duration-300 shadow-lg rounded-3xl">
          <CardContent className="p-8 flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-16 w-16 border-4 border-accent/5 group-hover:border-primary transition-all shadow-md">
                <AvatarImage src={activity.avatar} alt={activity.user} />
                <AvatarFallback className="bg-accent text-white">{activity.user[1].toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-xl font-black text-accent group-hover:text-primary transition-colors flex items-center gap-2">
                  {activity.user}
                  <span className="text-xs font-bold text-accent/30 bg-accent/5 px-2 py-0.5 rounded-full uppercase tracking-tighter">{activity.time}</span>
                </p>
                <p className="text-base text-accent/60 font-medium leading-relaxed">{activity.action}</p>
                <div className="flex items-center gap-4 pt-2 text-xs font-bold text-accent/40">
                  <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {activity.engagement.split('•')[0]}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {activity.engagement.split('•')[1]}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-accent/5 rounded-2xl group-hover:bg-primary/10 transition-all">
                {activity.type === 'youtube' && <Youtube className="text-red-600 h-8 w-8 active-icon" />}
                {activity.type === 'twitter' && <Twitter className="text-sky-500 h-8 w-8 active-icon" />}
                {activity.type === 'facebook' && <Facebook className="text-blue-700 h-8 w-8 active-icon" />}
              </div>
              <button className="text-accent/30 hover:text-accent transition-all">
                <ExternalLink className="h-5 w-5" />
              </button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}