"use client";
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useUserStore } from '@/store';

const SESSION_KEY = 'debug_overlay_shown';

export default function DebugUserOverlay() {
  if (process.env.NODE_ENV !== 'development') return null;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { user, isAuthenticated } = useUserStore();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const pathname = usePathname();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [visible, setVisible] = useState(false);

  // Only show on dashboard pages, only once per session, for 5 seconds
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (!isAuthenticated || !user) return;

    // Don't show on login/signup pages
    const isDashboardPage = !pathname.startsWith('/login') && !pathname.startsWith('/signup') && pathname !== '/';
    if (!isDashboardPage) return;

    // Only show once per session
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);
    if (alreadyShown) return;

    // Mark as shown and display
    sessionStorage.setItem(SESSION_KEY, 'true');
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, [isAuthenticated, user, pathname]);

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 12,
      right: 12,
      zIndex: 9999,
      background: 'rgba(30,41,59,0.95)',
      color: '#fff',
      padding: '12px 20px',
      borderRadius: 8,
      fontSize: 14,
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      pointerEvents: 'none',
      animation: 'fadeInOut 5s ease-in-out forwards',
    }}>
      <div><b>Role:</b> {user!.role}</div>
      <div><b>Email:</b> {user!.email}</div>
      <div><b>Approved:</b> {String(user!.approved)}</div>
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(10px); }
          10% { opacity: 0.95; transform: translateY(0); }
          80% { opacity: 0.95; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
