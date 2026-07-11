import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VoltForge Solar Sizing Calculator',
  description: 'Professional Solar Cable Sizing and Inverter Selector',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-transparent text-slate-100 antialiased">{children}</body>
    </html>
  );
}