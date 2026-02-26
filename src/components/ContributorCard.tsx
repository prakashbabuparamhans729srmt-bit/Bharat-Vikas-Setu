import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Youtube, Facebook, Instagram, Twitter, ExternalLink } from 'lucide-react';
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
    <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint="portrait"
        />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-navy">
            {category}
          </Badge>
        </div>
      </div>
      <CardHeader className="p-4 pb-0">
        <h3 className="text-lg font-bold font-headline leading-tight">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </CardHeader>
      <CardContent className="p-4 flex gap-3">
        {socials.youtube && <Link href={socials.youtube} className="text-accent hover:text-primary transition-colors"><Youtube size={18} /></Link>}
        {socials.facebook && <Link href={socials.facebook} className="text-accent hover:text-primary transition-colors"><Facebook size={18} /></Link>}
        {socials.instagram && <Link href={socials.instagram} className="text-accent hover:text-primary transition-colors"><Instagram size={18} /></Link>}
        {socials.twitter && <Link href={socials.twitter} className="text-accent hover:text-primary transition-colors"><Twitter size={18} /></Link>}
      </CardContent>
      <CardFooter className="p-4 pt-0 border-t mt-auto">
        <Link 
          href={`/contributors/${id}`} 
          className="w-full mt-3 text-sm font-medium flex items-center justify-center gap-1 text-primary hover:text-accent transition-colors"
        >
          पूरा प्रोफाइल देखें <ExternalLink size={14} />
        </Link>
      </CardFooter>
    </Card>
  );
}