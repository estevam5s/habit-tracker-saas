'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { DashboardSidebar, DashboardTopbar } from '@/components/dashboard/sidebar';
import { anime, easeOutExpo, animeStagger } from '@/components/landing/anime';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Page enter animation on route change
    anime('.dash-page', {
      opacity: [0, 1],
      translateY: [16, 0],
      filter: ['blur(8px)', 'blur(0px)'],
      duration: 600,
      ease: easeOutExpo,
    });
    anime('.dash-card', {
      opacity: [0, 1],
      translateY: [20, 0],
      scale: [0.98, 1],
      duration: 700,
      delay: animeStagger(60, { start: 150 }),
      ease: easeOutExpo,
    });
    anime('.dash-bar', {
      scaleY: [0, 1],
      duration: 800,
      delay: animeStagger(50, { start: 300 }),
      ease: easeOutExpo,
    });
  }, [pathname]);

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--canvas)' }}>
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar />
        <main className="dash-page flex-1 p-6 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
