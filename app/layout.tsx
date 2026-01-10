import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ChatBot } from '@/components/ui/ChatBot';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'InternEase Job Platform',
  description: 'The future of internship and job matching.',
};

import { Footer } from '@/components/layout/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme');
                  if (savedTheme) {
                    document.documentElement.setAttribute('data-theme', savedTheme);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
