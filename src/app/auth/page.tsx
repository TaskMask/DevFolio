'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import AuthForm from '@/components/AuthForm';
import CursorTracker from '@/components/CursorTracker';
import ClientOnlyNavigation from '@/components/ClientOnlyNavigation';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/feed');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content page-transition">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto">
              <div className="glass-dark border-violet-500/20 rounded-lg p-8 animate-pulse">
                <div className="h-8 bg-violet-500/20 rounded mb-4"></div>
                <div className="h-4 bg-violet-500/20 rounded mb-2"></div>
                <div className="h-4 bg-violet-500/20 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <CursorTracker />
      <ClientOnlyNavigation />
      
      <div className="relative z-10 page-content page-transition">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <AuthForm mode={mode} onModeChange={setMode} />
          </div>
        </div>
      </div>
    </div>
  );
}
