import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StaffDesk · Dashboard',
  description: 'HRM dashboard (interview exercise)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
