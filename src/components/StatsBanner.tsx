export function StatsBanner() {
  const stats = [
    { label: "योगदानकर्ता", value: "5,234", icon: "🤝" },
    { label: "वीडियो", value: "12,890", icon: "🎥" },
    { label: "क्षेत्र", value: "45", icon: "🎯" },
    { label: "ज़िले", value: "700+", icon: "📍" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-b border-navy/10">
      {stats.map((stat, idx) => (
        <div key={idx} className="text-center group">
          <div className="text-3xl mb-2 transition-transform group-hover:scale-110 duration-300">
            {stat.icon}
          </div>
          <div className="text-2xl font-bold font-headline text-navy">{stat.value}</div>
          <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}