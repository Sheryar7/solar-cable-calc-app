import './globals.css';
import type { Metadata } from 'next';

export const metadata = {
  title: "Sherry Solar Calc App | Solar System Engineering Calculator",
  description: "Enterprise grade solar PV, cable drop, and protection design calculator.",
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