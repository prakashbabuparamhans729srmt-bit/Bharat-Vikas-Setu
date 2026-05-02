
import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Chatbot } from '@/components/Chatbot';
import { FirebaseClientProvider } from '@/firebase';

/**
 * Metadata for PWA and SEO
 * Enhanced for native mobile installation experience with high-fidelity branding.
 */
export const metadata: Metadata = {
  title: 'भारत विकास सेतु | Sabka Saath, Sabka Vikas',
  description: 'राष्ट्र निर्माण की कड़ी - एक डिजिटल मंच जो देश के नायकों को जोड़ता है।',
  applicationName: 'भारत विकास सेतु',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'भारत विकास सेतु',
    startupImage: 'https://picsum.photos/seed/bvs-splash/1024/1024',
  },
  formatDetection: {
    telephone: false,
  },
  manifest: '/manifest.json',
  icons: {
    apple: [
      { url: 'https://picsum.photos/seed/bvs-icon-2/180/180', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#07F1D6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        {/* Apple PWA Native Icons */}
        <link rel="apple-touch-icon" href="https://picsum.photos/seed/bvs-logo-192/192/192" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-[#070707]">
        <FirebaseClientProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Chatbot />
              <Footer />
              <Toaster />
            </LanguageProvider>
          </ThemeProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
