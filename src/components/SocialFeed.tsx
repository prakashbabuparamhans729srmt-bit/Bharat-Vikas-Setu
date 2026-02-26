import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, Twitter, Facebook, PlayCircle } from 'lucide-react';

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
    <Card className="h-full border-2">
      <CardHeader className="pb-3 border-b">
        <CardTitle className="text-lg font-headline flex items-center gap-2">
          <span className="text-primary text-xl">📸</span> सोशल मीडिया एक्टिविटी फीड
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {ACTIVITIES.map((activity, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={activity.avatar} alt={activity.user} />
                  <AvatarFallback>{activity.user[1].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-bold text-navy">{activity.user}</p>
                  <p className="text-xs text-muted-foreground">{activity.action}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">{activity.time}</span>
                {activity.type === 'youtube' && <PlayCircle className="text-red-600 h-4 w-4" />}
                {activity.type === 'twitter' && <Twitter className="text-sky-500 h-4 w-4" />}
                {activity.type === 'facebook' && <Facebook className="text-blue-700 h-4 w-4" />}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}