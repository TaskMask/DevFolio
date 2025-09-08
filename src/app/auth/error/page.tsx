'use client';

import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, ArrowLeft, Mail } from 'lucide-react';
import Link from 'next/link';
import CursorTracker from '@/components/CursorTracker';
import ClientOnlyNavigation from '@/components/ClientOnlyNavigation';
import { Suspense } from 'react';

function AuthErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const getErrorMessage = (error: string | null) => {
    switch (error) {
      case 'Configuration':
        return 'There is a problem with the server configuration.';
      case 'AccessDenied':
  return 'Access denied. Please use a valid email address.';
      case 'Verification':
        return 'The verification token has expired or has already been used.';
      case 'Default':
      default:
        return 'An error occurred during authentication. Please try again.';
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <CursorTracker />
      <ClientOnlyNavigation />
      
      <div className="relative z-10 page-content page-transition">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <Card className="glass-dark border-red-500/20">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-white">
                  Authentication Error
                </CardTitle>
                <CardDescription className="text-violet-300">
                  {getErrorMessage(error)}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-red-400 mt-0.5" />
                    <div>
                      <p className="text-red-400 text-sm font-medium">
                        Email Required
                      </p>
                      <p className="text-red-300 text-sm mt-1">
                        Please make sure you&apos;re signing in with a valid email address.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/auth/signin" className="block">
                    <Button className="w-full btn-gradient h-12 text-white font-semibold">
                      Try Again
                    </Button>
                  </Link>
                  
                  <Link 
                    href="/"
                    className="flex items-center justify-center space-x-2 text-violet-300 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Home</span>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense fallback={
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
    }>
      <AuthErrorContent />
    </Suspense>
  );
}
