'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

const authSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type AuthFormData = z.infer<typeof authSchema>;

interface AuthFormProps {
  mode: 'login' | 'signup';
  onModeChange: (mode: 'login' | 'signup') => void;
}

export default function AuthForm({ mode, onModeChange }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      if (mode === 'signup') {
        await signUpWithEmail(data.email, data.password, data.name);
      } else {
        await signInWithEmail(data.email, data.password);
      }
      
      // Redirect to feed on success
      router.push('/feed');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };


  const toggleMode = () => {
    onModeChange(mode === 'login' ? 'signup' : 'login');
    setError(null);
    reset();
  };

  return (
    <Card className="glass-dark border-violet-500/20 max-w-md mx-auto">
      <div className="flex flex-col items-center mb-4">
        <Button
          type="button"
          variant="outline"
          className="w-full flex items-center justify-center gap-2 mb-2 bg-white text-black hover:bg-violet-100 border border-violet-300"
          onClick={async () => {
            setIsLoading(true);
            setError(null);
            try {
              await signInWithGoogle();
              router.push('/feed');
            } catch (error: unknown) {
              const errorMessage = error instanceof Error ? error.message : 'Google sign-in failed';
              setError(errorMessage);
            } finally {
              setIsLoading(false);
            }
          }}
          disabled={isLoading}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24" height="24"><path fill="#4285F4" d="M24 9.5c3.54 0 6.72 1.22 9.22 3.22l6.9-6.9C36.62 2.36 30.7 0 24 0 14.64 0 6.4 5.48 2.44 13.44l8.06 6.27C12.6 13.36 17.88 9.5 24 9.5z"/><path fill="#34A853" d="M46.1 24.5c0-1.54-.14-3.02-.4-4.45H24v8.43h12.44c-.54 2.9-2.18 5.36-4.64 7.02l7.18 5.59C43.6 37.36 46.1 31.46 46.1 24.5z"/><path fill="#FBBC05" d="M10.5 28.71c-1.13-3.36-1.13-6.96 0-10.32l-8.06-6.27C.64 16.36 0 20.06 0 24c0 3.94.64 7.64 2.44 11.13l8.06-6.27z"/><path fill="#EA4335" d="M24 46c6.7 0 12.62-2.36 17.12-6.43l-7.18-5.59c-2.02 1.36-4.62 2.16-7.44 2.16-6.12 0-11.4-3.86-13.5-9.48l-8.06 6.27C6.4 42.52 14.64 48 24 48z"/></svg>
          Continue with Google
        </Button>
      </div>
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-white">
          {mode === 'login' ? 'Welcome Back' : 'Join DevFolio'}
        </CardTitle>
        <CardDescription className="text-violet-300">
          {mode === 'login' 
            ? 'Sign in to showcase your projects' 
            : 'Create your account to get started'
          }
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          </div>
        )}
        
        
        {/* Email/Password Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-violet-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-violet-400" />
                <Input
                  {...register('name')}
                  type="text"
                  placeholder="Enter your full name"
                  className="pl-10 bg-black/30 border-violet-500/30 text-white placeholder:text-white/60"
                />
              </div>
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-violet-300 mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-violet-400" />
              <Input
                {...register('email')}
                type="email"
                placeholder="your.email@example.com"
                className="pl-10 bg-black/30 border-violet-500/30 text-white placeholder:text-white/60"
              />
            </div>
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-violet-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-violet-400" />
              <Input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="pl-10 pr-10 bg-black/30 border-violet-500/30 text-white placeholder:text-white/60"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-violet-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>
          
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full btn-gradient-alt h-12 text-white font-semibold"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
              </div>
            ) : (
              mode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </Button>
        </form>
        
        <div className="text-center">
          <p className="text-violet-400 text-sm">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={toggleMode}
              className="text-white hover:text-violet-300 font-medium transition-colors"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
        
        <div className="text-center">
          {/* Site is now open to all users, no email restriction message */}
        </div>
      </CardContent>
    </Card>
  );
}
