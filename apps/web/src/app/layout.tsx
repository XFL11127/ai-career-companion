import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from '@/components/SessionProvider';
import { PageViewTracker } from '@/components/PageViewTracker';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI学职同伴',
  description: '面向双非学生的 AI Copilot 式学职陪伴助手',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          <PageViewTracker />
          {children}
        </Providers>
      </body>
    </html>
  );
}
