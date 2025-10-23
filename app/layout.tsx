import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'FinTech Dashboard',
  description: 'Transaction analytics demo',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}

