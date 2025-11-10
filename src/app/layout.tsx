import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Toaster } from "@/components/ui/toaster";


export const metadata: Metadata = {
  title: 'Persistent Word Counter - Free Online Character & Word Count Tool',
  description: 'A free and simple online word and character counter. Your text is automatically saved as you type, and you can easily track your writing progress with our activity log.',
  keywords: 'word counter, character counter, online word count, text counter, persistent word counter, auto-saving text editor',
  authors: [{ name: 'Persistent Word Counter' }],
  openGraph: {
    title: 'Persistent Word Counter - Free Online Character & Word Count Tool',
    description: 'A free and simple online word and character counter. Your text is automatically saved as you type.',
    url: 'https://wordcounter.space',
    siteName: 'Persistent Word Counter',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Persistent Word Counter - Free Online Character & Word Count Tool',
    description: 'A free and simple online word and character counter. Your text is automatically saved as you type.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow w-full">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
