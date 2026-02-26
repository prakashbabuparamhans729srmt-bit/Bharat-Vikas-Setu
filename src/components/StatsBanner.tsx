import { Users, Video, Target, MapPin } from 'lucide-react';

export function StatsBanner() {
  const stats = [
    { label: "योगदानकर्ता", value: "5,234", icon: <Users className="w-8 h-8 text-primary active-icon" /> },
    { label: "वीडियो", value: "12,890", icon: <Video className="w-8 h-8 text-primary active-icon" /> },
    { label: "क्षेत्र", value: "45", icon: <Target className="w-8 h-8 text-primary active-icon" /> },
    { label: "ज़िले", value: "700+", icon: <MapPin className="w-8 h-8 text-primary active-icon" /> },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-12 border-y border-white/5">
      {stats.map((stat, idx) => (
        <div key={idx} className="text-center group p-8 rounded-3xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5 shadow-2xl">
          <div className="flex justify-center mb-5 transform group-hover:scale-125 transition-all duration-500">
            {stat.icon}
          </div>
          <div className="text-4xl font-black font-headline text-white mb-2 glow-text">{stat.value}</div>
          <div className="text-xs text-white/40 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}