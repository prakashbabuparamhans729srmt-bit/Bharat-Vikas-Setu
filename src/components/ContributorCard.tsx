import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Youtube, Facebook, Instagram, Twitter, ExternalLink, Zap } from 'lucide-react';
import Link from 'next/link';

interface ContributorCardProps {
  id: string;
  name: string;
  role: string;
  category: string;
  imageUrl: string;
  socials: {
    youtube?: string;
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}

export function ContributorCard({ id, name, role, category, imageUrl, socials }: ContributorCardProps) {
  return (
    <Card className="group overflow-hidden border border-white/5 bg-white/5 hover:border-primary/40 transition-all duration-500 rounded-[2.5rem] shadow-2xl hover:shadow-primary/5">
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          data-ai-hint="portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-primary text-black font-extrabold px-4 py-1.5 rounded-xl border-none shadow-lg">
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-6 pb-0 space-y-1">
        <h3 className="text-2xl font-bold font-headline text-white group-hover:text-primary transition-colors leading-tight glow-text">{name}</h3>
        <p className="text-sm text-white/50 font-medium flex items-center gap-2">
          <Zap className="h-3 w-3 text-primary active-icon" /> {role}
        </p>
      </CardHeader>
      <CardContent className="p-6 flex gap-4">
        {socials.youtube && <Link href={socials.youtube} className="text-white/30 hover:text-primary transition-all hover:scale-125"><Youtube size={20} className="active-icon" /></Link>}
        {socials.facebook && <Link href={socials.facebook} className="text-white/30 hover:text-primary transition-all hover:scale-125"><Facebook size={20} className="active-icon" /></Link>}
        {socials.instagram && <Link href={socials.instagram} className="text-white/30 hover:text-primary transition-all hover:scale-125"><Instagram size={20} className="active-icon" /></Link>}
        {socials.twitter && <Link href={socials.twitter} className="text-white/30 hover:text-primary transition-all hover:scale-125"><Twitter size={20} className="active-icon" /></Link>}
      </CardContent>
      <CardFooter className="p-6 pt-0 mt-auto">
        <Link 
          href={`/contributors/${id}`} 
          className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-primary hover:text-black text-white/70 py-4 rounded-2xl transition-all font-bold text-sm border border-white/5 hover:border-primary group/link"
        >
          पूरा प्रोफाइल देखें <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </Link>
      </CardFooter>
    </Card>
  );
}