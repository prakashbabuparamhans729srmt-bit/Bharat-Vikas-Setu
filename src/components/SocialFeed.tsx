import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, Twitter, Facebook, PlayCircle, Activity } from 'lucide-react';

const ACTIVITIES = [
  {
    user: "@kisan_bhai",
    action: "ने नई फसल तकनीक वीडियो डाला",
    time: "2h ago",
    type: "youtube",
    avatar: "https://picsum.photos/seed/kb/40/40"
  },
  {
    user: "@scientist_rajesh",
    action: "का नया शोध वायरल",
    time: "5h ago",
    type: "twitter",
    avatar: "https://picsum.photos/seed/sr/40/40"
  },
  {
    user: "@artist_priya",
    action: "की प्रदर्शनी लाइव",
    time: "8h ago",
    type: "facebook",
    avatar: "https://picsum.photos/seed/ap/40/40"
  }
];

export function SocialFeed() {
  return (
    <Card className="h-full border border-white/5 bg-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden">
      <CardHeader className="pb-5 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-headline flex items-center gap-3 text-white">
          <Activity className="text-primary active-icon w-6 h-6" /> सोशल मीडिया एक्टिविटी
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-white/5">
          {ACTIVITIES.map((activity, idx) => (
            <div key={idx} className="p-6 flex items-center justify-between hover:bg-white/5 transition-all group">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-white/10 group-hover:border-primary transition-all">
                  <AvatarImage src={activity.avatar} alt={activity.user} />
                  <AvatarFallback className="bg-secondary">{activity.user[1].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-base font-bold text-white group-hover:text-primary transition-colors">{activity.user}</p>
                  <p className="text-xs text-white/40 font-medium">{activity.action}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[10px] text-white/30 uppercase tracking-tighter">{activity.time}</span>
                {activity.type === 'youtube' && <PlayCircle className="text-red-500 h-5 w-5 active-icon" />}
                {activity.type === 'twitter' && <Twitter className="text-cyan-400 h-5 w-5 active-icon" />}
                {activity.type === 'facebook' && <Facebook className="text-blue-500 h-5 w-5 active-icon" />}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}