import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Youtube, Facebook, Instagram, Twitter, ExternalLink, Zap, BookOpen } from 'lucide-react';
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
    <Card className={`group overflow-hidden border-2 transition-all duration-500 rounded-[2.5rem] shadow-xl hover:shadow-2xl ${featured ? 'border-primary/20 bg-white hover:border-primary' : 'border-accent/5 bg-white hover:border-secondary'}`}>
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          data-ai-hint="portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-transparent"></div>
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className={`${featured ? 'bg-primary' : 'bg-secondary'} text-white font-black px-4 py-1.5 rounded-xl border-none shadow-lg uppercase text-[10px] tracking-widest`}>
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-6 pb-0 space-y-1 text-center">
        <h3 className="text-2xl font-bold font-headline text-accent group-hover:text-primary transition-colors leading-tight glow-text">{name}</h3>
        <p className="text-sm text-accent/50 font-bold flex items-center justify-center gap-2">
          <Zap className="h-3 w-3 text-primary active-icon" /> {role}
        </p>
      </CardHeader>
      <CardContent className="p-6 flex justify-center gap-5">
        {socials.youtube && <Link href={socials.youtube} className="text-accent/30 hover:text-red-600 transition-all hover:scale-150"><Youtube size={24} className="active-icon" /></Link>}
        {socials.facebook && <Link href={socials.facebook} className="text-accent/30 hover:text-blue-700 transition-all hover:scale-150"><Facebook size={24} className="active-icon" /></Link>}
        {socials.instagram && <Link href={socials.instagram} className="text-accent/30 hover:text-pink-600 transition-all hover:scale-150"><Instagram size={24} className="active-icon" /></Link>}
        {socials.twitter && <Link href={socials.twitter} className="text-accent/30 hover:text-sky-500 transition-all hover:scale-150"><Twitter size={24} className="active-icon" /></Link>}
      </CardContent>
      <CardFooter className="p-6 pt-0 mt-auto flex flex-col gap-3">
        <Link 
          href={`/contributors/${id}`} 
          className="w-full flex items-center justify-center gap-2 bg-accent/5 hover:bg-accent hover:text-white text-accent font-black py-3 rounded-xl transition-all text-sm border border-accent/10 group/link"
        >
          पूरा प्रोफाइल <ExternalLink size={16} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
        {featured && (
          <Link 
            href={`/blog/${id}`} 
            className="w-full flex items-center justify-center gap-2 bg-secondary/10 hover:bg-secondary hover:text-white text-secondary font-black py-3 rounded-xl transition-all text-sm border border-secondary/20"
          >
            <BookOpen size={16} /> वर्किंग ब्लॉग देखें
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}