import type {Metadata} from 'next';
import './globals.css';
import {cn} from '@/lib/utils';
import {Header} from '@/components/header';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'NestFind',
  description: 'A comprehensive real estate web application for property discovery and browsing.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className={cn('font-body antialiased bg-background min-h-screen flex flex-col')}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
