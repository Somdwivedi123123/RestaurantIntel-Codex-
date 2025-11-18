import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Restaurant Intelligence Platform',
  description:
    'Adaptive dashboards, competitive intelligence, and AI orchestration for restaurant leaders using Next.js, LangGraph, Gemini, and Firebase.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className={`${inter.className} min-h-screen bg-slate-950`}>{children}</body>
    </html>
  );
}
