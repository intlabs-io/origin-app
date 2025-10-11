import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Geist, Geist_Mono } from 'next/font/google';

import StytchProvider from '@/components/auth/stytch-provider';
import { ToastProvider } from '@/components/layout/ToastProvider';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'ORIGIN by Intlabs',
  description: 'ORIGIN is a next generation data governance platform',
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StytchProvider>
          <ThemeProvider defaultTheme="system" enableSystem>
            {children}
            <ToastProvider />
          </ThemeProvider>
        </StytchProvider>
      </body>
    </html>
  );
}
