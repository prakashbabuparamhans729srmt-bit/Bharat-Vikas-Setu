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
    <Card className={`group overflow-hidden border-4 transition-all duration-700 rounded-[3rem] shadow-2xl hover:shadow-[0_40px_80px_rgba(7,241,214,0.15)] ${featured ? 'border-primary/20 bg-[#161C21] hover:border-primary' : 'border-white/5 bg-[#161C21] hover:border-primary/50'}`}>
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-125 group-hover:rotate-2"
          data-ai-hint="portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent"></div>
        <div className="absolute top-6 right-6 flex flex-col gap-2">
          {featured && (
            <div className="bg-primary p-2 rounded-xl shadow-lg animate-pulse">
               <Star className="h-5 w-5 text-black fill-current" />
            </div>
          )}
          <Badge className="bg-primary text-black font-black px-5 py-2 rounded-2xl border-none shadow-xl uppercase text-[10px] tracking-widest">
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-8 pb-0 space-y-2 text-center">
        <h3 className="text-3xl font-bold font-headline text-white group-hover:text-primary transition-colors leading-tight glow-text">{name}</h3>
        <p className="text-base text-white/40 font-black flex items-center justify-center gap-3 italic">
          <Zap className="h-4 w-4 text-primary active-icon" /> {role}
        </p>
      </CardHeader>
      <CardContent className="p-8 flex justify-center gap-8">
        {socials.youtube && <Link href={socials.youtube} className="group/icon p-3 bg-white/5 rounded-2xl hover:bg-primary/10 transition-all"><Youtube size={28} className="text-white/20 group-hover/icon:text-primary active-icon" /></Link>}
        {socials.facebook && <Link href={socials.facebook} className="group/icon p-3 bg-white/5 rounded-2xl hover:bg-primary/10 transition-all"><Facebook size={28} className="text-white/20 group-hover/icon:text-primary active-icon" /></Link>}
        {socials.instagram && <Link href={socials.instagram} className="group/icon p-3 bg-white/5 rounded-2xl hover:bg-primary/10 transition-all"><Instagram size={28} className="text-white/20 group-hover/icon:text-primary active-icon" /></Link>}
        {socials.twitter && <Link href={socials.twitter} className="group/icon p-3 bg-white/5 rounded-2xl hover:bg-primary/10 transition-all"><Twitter size={28} className="text-white/20 group-hover/icon:text-primary active-icon" /></Link>}
      </CardContent>
      <CardFooter className="p-8 pt-0 mt-auto flex flex-col gap-4">
        <Link 
          href={`/contributors/${id}`} 
          className="w-full h-14 flex items-center justify-center gap-3 bg-primary/10 hover:bg-primary hover:text-black text-primary font-black rounded-2xl transition-all text-base border border-primary/20 group/link shadow-sm"
        >
          पूरा प्रोफाइल देखें <ExternalLink size={20} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </Link>
        <Link 
          href={`/contributors/${id}#blog`} 
          className="w-full h-14 flex items-center justify-center gap-3 bg-white/5 hover:bg-white hover:text-black text-white font-black rounded-2xl transition-all text-base border border-white/10 shadow-sm"
        >
          <BookOpen size={20} className="active-icon" /> वर्किंग ब्लॉग
        </Link>
      </CardFooter>
    </Card>
  );
}