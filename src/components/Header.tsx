
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Zap, 
  Bell, 
  Globe, 
  Check, 
  Settings, 
  Image as ImageIcon, 
  Users, 
  LayoutDashboard, 
  FilePlus,
  BarChart3,
  MessageSquare,
  Map as MapIcon,
  BookMarked,
  Video,
  Award,
  GraduationCap,
  Briefcase,
  Box,
  Calendar,
  HandHeart,
  TrendingUp,
  Lock,
  MoreHorizontal,
  LogOut,
  Sparkles,
  UserPlus,
  Menu,
  Loader2
} from 'lucide-react';
import { useLanguage, languages } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useRouter, usePathname } from 'next/navigation';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';

/**
 * Universal Navigation: Header
 * Fully integrated with Firebase Auth and real session management.
 */
export function Header() {
  const { t, setLanguage, language } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  // Fetch real-time user name if contributor doc exists
  const profileRef = useMemoFirebase(() => {
    return user ? doc(firestore, 'contributors', user.uid) : null;
  }, [firestore, user]);
  const { data: profile } = useDoc(profileRef);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const primaryLinks = [
    { href: "/home", label: t('home'), icon: <Zap className="w-4 h-4 text-primary active-icon" /> },
    { href: "/schemes", label: t('schemes'), icon: <BookMarked className="w-4 h-4 text-primary active-icon" /> },
    { href: "/map", label: t('map'), icon: <MapIcon className="w-4 h-4 text-primary active-icon" /> },
    { href: "/e-learning", label: "ई-लर्निंग", icon: <GraduationCap className="w-4 h-4 text-primary active-icon" /> },
    { href: "/opportunities", label: "अवसर", icon: <Briefcase className="w-4 h-4 text-primary active-icon" /> },
    { href: "/inventory", label: "इन्वेंटरी", icon: <Box className="w-4 h-4 text-primary active-icon" /> },
    { href: "/events", label: "इवेंट्स", icon: <Calendar className="w-4 h-4 text-primary active-icon" /> },
    { href: "/funding", label: "फंडिंग", icon: <HandHeart className="w-4 h-4 text-primary active-icon" /> },
  ];

  const moreLinks = [
    { href: "/join", label: "रजिस्ट्रेशन", icon: <UserPlus className="w-4 h-4 text-primary active-icon" /> },
    { href: "/gallery", label: "गैलरी", icon: <ImageIcon className="w-4 h-4 text-primary active-icon" /> },
    { href: "/contributors", label: "योगदानकर्ता", icon: <Users className="w-4 h-4 text-primary active-icon" /> },
    { href: "/forum", label: "फोरम", icon: <MessageSquare className="w-4 h-4 text-primary active-icon" /> },
    { href: "/success-stories", label: "सफलता गाथा", icon: <Sparkles className="w-4 h-4 text-primary active-icon" /> },
    { href: "/impact", label: "इम्पैक्ट", icon: <TrendingUp className="w-4 h-4 text-primary active-icon" /> },
    { href: "/certificates", label: "सर्टिफिकेट्स", icon: <Award className="w-4 h-4 text-primary active-icon" /> },
    { href: "/consultation", label: "परामर्श", icon: <Video className="w-4 h-4 text-primary active-icon" /> },
    { href: "/analytics", label: "एनालिटिक्स", icon: <BarChart3 className="w-4 h-4 text-primary active-icon" /> },
    { href: "/settings", label: "सेटिंग्स", icon: <Settings className="w-4 h-4 text-primary active-icon" /> },
    { href: "/admin", label: "एडमिन", icon: <Lock className="w-4 h-4 text-red-500 active-icon" /> },
    { href: "/dashboard", label: "डैशबोर्ड", icon: <LayoutDashboard className="w-4 h-4 text-primary active-icon" /> },
  ];

  const isAuthPage = pathname === '/';
  const displayName = profile?.name || user?.displayName || 'सदस्य';

  return (
    <header className="sticky top-0 z-[100] w-full border-b-4 border-primary/10 bg-[#070707]/95 backdrop-blur-2xl shadow-2xl transition-all">
      <div className="container mx-auto px-4 flex h-24 items-center justify-between">
        <div className="flex items-center gap-8 overflow-hidden">
          <Link href={isAuthPage ? "/" : "/home"} className="flex items-center space-x-4 group shrink-0">
            <div className="bg-primary/5 p-4 rounded-[1.5rem] group-hover:bg-primary/20 transition-all border-2 border-primary/20 shadow-[0_0_30px_rgba(7,241,214,0.1)]">
              <span className="text-4xl filter drop-shadow-lg scale-110">🇮🇳</span>
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="text-3xl font-black font-headline tracking-tighter text-white leading-none glow-text uppercase">
                भारत विकास सेतु
              </span>
              <span className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mt-1 italic">
                SABKA SAATH, SABKA VIKAS
              </span>
            </div>
          </Link>

          {!isAuthPage && user && (
            <nav className="hidden xl:flex items-center space-x-2 ml-6 h-12 bg-white/5 px-4 rounded-2xl border border-white/5">
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex w-max space-x-6 py-2">
                  {primaryLinks.map((link) => (
                    <Link 
                      key={link.href} 
                      href={link.href} 
                      className={`text-white/50 hover:text-primary transition-all flex items-center gap-2.5 text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-xl hover:bg-white/5 ${pathname === link.href ? 'text-primary bg-white/10' : ''}`}
                    >
                      {link.icon} {link.label}
                    </Link>
                  ))}
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="text-white/50 hover:text-primary transition-all flex items-center gap-2.5 text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-xl hover:bg-white/5 focus:outline-none">
                        <MoreHorizontal className="w-4 h-4 text-primary" /> और खोजें
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-[#161C21] border-primary/20 text-white w-72 rounded-[2rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] p-4">
                      <ScrollArea className="h-[450px]">
                        <div className="space-y-2 p-2">
                          {moreLinks.map((link) => (
                            <DropdownMenuItem key={link.href} asChild className="hover:bg-primary/10 rounded-xl cursor-pointer p-0 focus:bg-primary/10">
                              <Link href={link.href} className="flex items-center gap-4 w-full p-4 font-black uppercase text-[11px] tracking-widest">
                                {link.icon} {link.label}
                              </Link>
                            </DropdownMenuItem>
                          ))}
                        </div>
                      </ScrollArea>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <ScrollBar orientation="horizontal" className="hidden" />
              </ScrollArea>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-6">
          {!isAuthPage && user && (
            <div className="hidden lg:flex items-center gap-4 mr-4 border-r border-white/10 pr-6">
               <Link href="/dashboard" className="flex items-center gap-4 hover:bg-white/5 p-2 rounded-2xl transition-all group">
                  <div className="text-right hidden xl:block">
                     <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">स्वागत है,</p>
                     <p className="text-sm font-black text-white group-hover:text-primary transition-colors">{displayName}</p>
                  </div>
                  <LayoutDashboard className="h-7 w-7 active-icon" />
               </Link>
               <button onClick={handleLogout} title="Logout" className="text-white/40 hover:text-red-500 transition-all p-2 rounded-xl hover:bg-white/5">
                  <LogOut className="h-7 w-7 active-icon text-red-500" />
               </button>
            </div>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="relative cursor-pointer group p-2 hover:bg-white/5 rounded-xl transition-all">
                <Globe className="h-8 w-8 text-primary active-icon" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#161C21] border-primary/20 text-white max-h-[500px] overflow-y-auto w-64 rounded-[2rem] shadow-2xl p-4">
              <div className="grid grid-cols-1 gap-2">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    onClick={() => setLanguage(lang.code as any)}
                    className="flex items-center justify-between p-4 hover:bg-primary/10 focus:bg-primary/10 cursor-pointer rounded-2xl transition-all"
                  >
                    <span className="font-black text-sm">{lang.native}</span>
                    {language === lang.code && <Check className="h-5 w-5 text-primary animate-bounce-slow" />}
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {!isAuthPage && user && (
            <div className="relative cursor-pointer hover:scale-110 transition-all p-2 rounded-xl hover:bg-white/5 group">
               <Bell className="h-8 w-8 text-primary active-icon group-hover:rotate-12" />
               <span className="absolute top-2 right-2 h-4 w-4 bg-red-600 rounded-full border-2 border-[#070707] animate-pulse"></span>
            </div>
          )}

          {!isAuthPage && user && (
            <Button asChild className="bg-primary text-black hover:bg-primary/90 font-black px-8 h-16 rounded-[1.5rem] shadow-[0_15px_40px_rgba(7,241,214,0.3)] hover:scale-105 transition-all hidden md:flex active:scale-95">
              <Link href="/blog/create" className="flex items-center gap-3">
                <FilePlus className="h-6 w-6 active-icon text-black" /> पोस्ट करें
              </Link>
            </Button>
          )}

          {isUserLoading && <Loader2 className="animate-spin text-primary" />}

          {!isAuthPage && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="xl:hidden text-primary h-14 w-14 rounded-2xl hover:bg-white/5">
                  <Menu className="h-10 w-10" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#161C21] border-primary/20 text-white w-screen max-w-[300px] rounded-[2rem] shadow-2xl p-6">
                 <ScrollArea className="h-[70vh]">
                   <div className="space-y-4">
                      <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-4">नेविगेशन</p>
                      {primaryLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild className="p-0">
                           <Link href={link.href} className="flex items-center gap-4 w-full p-4 hover:bg-primary/10 rounded-xl transition-all font-black uppercase text-[11px]">
                             {link.icon} {link.label}
                           </Link>
                        </DropdownMenuItem>
                      ))}
                      <div className="h-px bg-white/5 my-4"></div>
                      {moreLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild className="p-0">
                           <Link href={link.href} className="flex items-center gap-4 w-full p-4 hover:bg-primary/10 rounded-xl transition-all font-black uppercase text-[11px]">
                             {link.icon} {link.label}
                           </Link>
                        </DropdownMenuItem>
                      ))}
                      <div className="h-px bg-white/5 my-4"></div>
                      <Button onClick={handleLogout} variant="destructive" className="w-full h-14 rounded-xl font-black gap-2">
                         <LogOut size={18} /> लॉगआउट
                      </Button>
                   </div>
                 </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
