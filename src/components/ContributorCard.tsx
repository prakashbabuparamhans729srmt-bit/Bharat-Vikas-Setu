
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Youtube, Facebook, Instagram, Twitter, ExternalLink, Zap, BookOpen, Star } from 'lucide-react';
import Link from 'next/link';

interface ContributorCardProps {
  id: string;
  name: string;
  role: string;
  category: string;
  imageUrl: string;
  featured?: boolean;
  socials: {
    youtube?: string;
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}

export function ContributorCard({ id, name, role, category, imageUrl, socials, featured }: ContributorCardProps) {
  return (
    <Card className={`group overflow-hidden border-4 transition-all duration-700 rounded-[3rem] shadow-2xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] ${featured ? 'border-primary/20 bg-white hover:border-primary' : 'border-accent/5 bg-white hover:border-secondary'}`}>
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-125 group-hover:rotate-2"
          data-ai-hint="portrait"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent`}></div>
        <div className="absolute top-6 right-6 flex flex-col gap-2">
          {featured && (
            <div className="bg-muted p-2 rounded-xl shadow-lg animate-pulse">
               <Star className="h-5 w-5 text-accent fill-current" />
            </div>
          )}
          <Badge className={`${featured ? 'bg-primary' : 'bg-secondary'} text-white font-black px-5 py-2 rounded-2xl border-none shadow-xl uppercase text-[10px] tracking-widest`}>
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-8 pb-0 space-y-2 text-center">
        <h3 className="text-3xl font-bold font-headline text-accent group-hover:text-primary transition-colors leading-tight glow-text">{name}</h3>
        <p className="text-base text-accent/50 font-black flex items-center justify-center gap-3 italic">
          <Zap className="h-4 w-4 text-primary active-icon" /> {role}
        </p>
      </CardHeader>
      <CardContent className="p-8 flex justify-center gap-8">
        {socials.youtube && <Link href={socials.youtube} className="group/icon p-3 bg-accent/5 rounded-2xl hover:bg-red-600/10 transition-all"><Youtube size={28} className="text-accent/30 group-hover/icon:text-red-600 active-icon" /></Link>}
        {socials.facebook && <Link href={socials.facebook} className="group/icon p-3 bg-accent/5 rounded-2xl hover:bg-blue-700/10 transition-all"><Facebook size={28} className="text-accent/30 group-hover/icon:text-blue-700 active-icon" /></Link>}
        {socials.instagram && <Link href={socials.instagram} className="group/icon p-3 bg-accent/5 rounded-2xl hover:bg-pink-600/10 transition-all"><Instagram size={28} className="text-accent/30 group-hover/icon:text-pink-600 active-icon" /></Link>}
        {socials.twitter && <Link href={socials.twitter} className="group/icon p-3 bg-accent/5 rounded-2xl hover:bg-sky-500/10 transition-all"><Twitter size={28} className="text-accent/30 group-hover/icon:text-sky-500 active-icon" /></Link>}
      </CardContent>
      <CardFooter className="p-8 pt-0 mt-auto flex flex-col gap-4">
        <Button asChild variant="outline" className="w-full h-14 flex items-center justify-center gap-3 bg-accent/5 hover:bg-accent hover:text-white text-accent font-black rounded-2xl transition-all text-base border-2 border-accent/10 group/link shadow-sm">
          <Link href={`/contributors/${id}`}>
            पूरा प्रोफाइल देखें <ExternalLink size={20} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </Link>
        </Button>
        <Button asChild variant="secondary" className="w-full h-14 flex items-center justify-center gap-3 bg-secondary/5 hover:bg-secondary hover:text-white text-secondary font-black rounded-2xl transition-all text-base border-2 border-secondary/20 shadow-sm">
          <Link href={`/contributors/${id}#blog`}>
            <BookOpen size={20} className="active-icon" /> वर्किंग ब्लॉग
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
