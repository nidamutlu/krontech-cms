import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin · Krontech CMS',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-admin min-h-screen bg-ink-950 text-ink-100">
      {children}
    </div>
  );
}
