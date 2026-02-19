import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'School Management Portal',
  description: 'A modern school management portal built with Next.js, Node.js and MongoDB.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
