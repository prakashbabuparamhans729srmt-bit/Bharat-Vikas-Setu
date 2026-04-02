
"use client";

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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

/**
 * ContributorCard: Flow Bridge
 * Connects the contributor list directly to their profile and active blog section.
 */
export function ContributorCard({ id, name, role, category, imageUrl, socials, featured }: ContributorCardProps) {
  return (
    <Card className={`group overflow-hidden border-[6px] transition-all duration-700 rounded-[4rem] shadow-2xl hover:shadow-[0_60px_120px_rgba(0,0,0,0.4)] ${featured ? 'border-primary/20 bg-[#161C21]/50 backdrop-blur-xl hover:border-primary' : 'border-white/5 bg-[#161C21]/30 backdrop-blur-md hover:border-secondary'}`}>
      <div className="relative h-80 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-[1500ms] group-hover:scale-125 group-hover:rotate-3"
          data-ai-hint="portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-90"></div>
        <div className="absolute top-8 right-8 flex flex-col gap-4">
          {featured && (
            <div className="bg-primary p-3 rounded-2xl shadow-2xl animate-bounce-slow">
               <Star className="h-6 w-6 text-black fill-current" />
            </div>
          )}
          <Badge className={`${featured ? 'bg-primary' : 'bg-secondary'} text-white font-black px-6 py-3 rounded-2xl border-none shadow-2xl uppercase text-[11px] tracking-[0.2em] scale-110`}>
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-10 pb-0 space-y-4 text-center">
        <h3 className="text-4xl font-black font-headline text-white group-hover:text-primary transition-colors leading-none glow-text">{name}</h3>
        <p className="text-lg text-white/40 font-black flex items-center justify-center gap-3 italic uppercase tracking-tighter">
          <Zap className="h-5 w-5 text-primary active-icon" /> {role}
        </p>
      </CardHeader>
      <CardContent className="p-10 flex justify-center gap-10">
        {socials.youtube && (
          <Link href={socials.youtube} className="group/icon p-4 bg-white/5 rounded-[1.5rem] hover:bg-red-600/20 transition-all border border-white/5 hover:border-red-600/40">
            <Youtube size={32} className="text-white/20 group-hover/icon:text-red-600 active-icon transition-colors" />
          </Link>
        )}
        {socials.facebook && (
          <Link href={socials.facebook} className="group/icon p-4 bg-white/5 rounded-[1.5rem] hover:bg-blue-700/20 transition-all border border-white/5 hover:border-blue-700/40">
            <Facebook size={32} className="text-white/20 group-hover/icon:text-blue-700 active-icon transition-colors" />
          </Link>
        )}
        {socials.instagram && (
          <Link href={socials.instagram} className="group/icon p-4 bg-white/5 rounded-[1.5rem] hover:bg-pink-600/20 transition-all border border-white/5 hover:border-pink-600/40">
            <Instagram size={32} className="text-white/20 group-hover/icon:text-pink-600 active-icon transition-colors" />
          </Link>
        )}
        {socials.twitter && (
          <Link href={socials.twitter} className="group/icon p-4 bg-white/5 rounded-[1.5rem] hover:bg-sky-500/20 transition-all border border-white/5 hover:border-sky-500/40">
            <Twitter size={32} className="text-white/20 group-hover/icon:text-sky-500 active-icon transition-colors" />
          </Link>
        )}
      </CardContent>
      <CardFooter className="p-10 pt-0 mt-auto flex flex-col gap-6">
        <Button asChild variant="outline" className="w-full h-16 flex items-center justify-center gap-4 bg-white/5 hover:bg-white/10 text-white font-black rounded-2xl transition-all text-xl border-2 border-white/10 group/link shadow-2xl active:scale-95">
          <Link href={`/contributors/${id}`}>
            प्रोफाइल देखें <ExternalLink size={24} className="group-hover/link:translate-x-2 group-hover/link:-translate-y-2 transition-transform active-icon" />
          </Link>
        </Button>
        <Button asChild variant="secondary" className="w-full h-16 flex items-center justify-center gap-4 bg-secondary/10 hover:bg-secondary hover:text-white text-secondary font-black rounded-2xl transition-all text-xl border-2 border-secondary/20 shadow-2xl active:scale-95 group/blog">
          <Link href={`/contributors/${id}#blog`}>
            <BookOpen size={24} className="active-icon group-hover/blog:scale-110 transition-transform" /> वर्किंग ब्लॉग
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
