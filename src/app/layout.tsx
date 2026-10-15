import type {Metadata} from 'next';
import { Lato, Geist } from 'next/font/google';
import './globals.css'; // Global styles
import Providers from '@/providers/app-providers';
import { cn } from "@/lib/utils";
import { getOutlets } from '@/server/outlets';
import { getSiteSettings } from '@/server/cms-content';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const lato = Lato({
  subsets: ['latin'],
  weight: ['100', '300', '400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tranquility Spa & Wellness | Balancing Body, Mind and Spirit',
  description: 'Tranquility Spa is your premium wellness escape for the body, mind, and soul with five-star hotels and prime locations across Nepal. Exclusive spa therapies, expert therapists and luxurious ambiance.',
};

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const [outlets, settings] = await Promise.all([getOutlets(), getSiteSettings()]);

  return (
    <html lang="en" className={cn(lato.variable, "font-sans", geist.variable)}>
      <body suppressHydrationWarning className="bg-neutral-50 antialiased selection:bg-primary/20 selection:text-primary">
        <Providers outlets={outlets} settings={settings}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
