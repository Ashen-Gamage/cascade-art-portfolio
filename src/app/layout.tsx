import type { Metadata } from 'next';
import './globals.css';
import './motion.css';
import './home-redesign.css';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
export const metadata: Metadata = { title: 'Cascade Art — Photography with a point of view', description: 'A considered collection of images by Cascade Art. Browse the portfolio and get in touch about your next project.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SiteNav />{children}<Footer /></body></html>; }
