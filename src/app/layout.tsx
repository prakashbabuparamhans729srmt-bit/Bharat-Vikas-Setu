
import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Chatbot } from '@/components/Chatbot';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Bharat Vikas Setu | Sabka Saath, Sabka Vikas',
  description: 'A platform connecting contributors for national development and inclusivity.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Bharat Vikas Setu',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: '#07F1D6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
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
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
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
