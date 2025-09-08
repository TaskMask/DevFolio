'use client';

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  Sparkles,
  Heart,
  Rocket,
  Trophy,
  Mail,
  Lock
} from "lucide-react";

function HomePageContent() {
  const { user, signInWithEmail } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await signInWithEmail(email, password);
      router.push('/feed');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };


  const handleJoinCommunity = () => {
    router.push('/auth');
  };

  // Redirect to feed if user is already logged in
  useEffect(() => {
    if (user) {
      router.push('/feed');
    }
  }, [user, router]);

  // Show loading state while checking authentication
  if (user) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/80 font-medium">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <CursorTracker />
      
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 float-element rounded-full animate-float animate-breathe"></div>
        <div className="absolute top-40 right-20 w-32 h-32 float-element rounded-full animate-float-delay animate-pulse-slow"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 float-element rounded-full animate-float animate-breathe"></div>
        <div className="absolute bottom-20 right-1/3 w-24 h-24 float-element rounded-full animate-float-delay animate-glow"></div>
        <div className="absolute top-1/2 left-20 w-12 h-12 float-element rounded-full animate-float animate-pulse-slow"></div>
        <div className="absolute top-1/3 right-40 w-28 h-28 float-element rounded-full animate-float-delay animate-breathe"></div>
        <div className="absolute top-60 left-1/2 w-14 h-14 float-element rounded-full animate-float animate-glow"></div>
        <div className="absolute bottom-40 left-10 w-18 h-18 float-element rounded-full animate-float-delay animate-pulse-slow"></div>
      </div>

        <ClientOnlyNavigation />

      {/* Main Content */}
      <main className="relative z-10 page-content page-transition">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
            
            {/* Left side - Hero content */}
            <div className="text-center">
              <div className="mb-10">
                <h1 className="text-3xl lg:text-4xl font-black text-white mb-2 text-shadow-lg tracking-tight animate-fade-in-up">
                  WELCOME TO
                </h1>
                <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter leading-none animate-fade-in-up animate-delay-200 text-gradient-animated">
                  DEVFOLIO
                </h1>
                <p className="text-lg lg:text-xl text-white/95 mb-8 max-w-xl mx-auto leading-relaxed font-medium animate-fade-in-up animate-delay-400">
                  The next generation social community for <span className="text-violet-300 font-bold hover:text-gradient-animated transition-all duration-300">everyone</span>! 
                  Connect with your peers, showcase projects, get reactions, 
                  build your portfolio and much more to come!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-600">
                <a href="/feed">
                  <Button size="lg" className="btn-gradient text-white px-8 py-4 text-lg font-bold rounded-2xl interactive-element btn-animated hover-pulse group">
                    <Rocket className="mr-2 h-5 w-5 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                    Explore Projects!
                  </Button>
                </a>
                <a href="/explore">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="glass border-violet-500/30 text-white hover:bg-violet-500/10 px-8 py-4 text-lg font-semibold rounded-2xl interactive-element hover-lift group"
                  >
                    <span className="group-hover:text-gradient-animated transition-all duration-300">Discover More</span>
                  </Button>
                </a>
              </div>

              {/* Floating character illustrations would go here */}
              <div className="absolute bottom-0 left-0 right-0 hidden lg:block">
                <div className="flex justify-center items-end space-x-4">
                  {/* Placeholder for character illustrations */}
                  <div className="w-16 h-20 bg-white/20 rounded-full animate-float"></div>
                  <div className="w-20 h-24 bg-pink-400/30 rounded-full animate-float-delay"></div>
                  <div className="w-18 h-22 bg-blue-400/30 rounded-full animate-float"></div>
                  <div className="w-16 h-20 bg-green-400/30 rounded-full animate-float-delay"></div>
                  <div className="w-14 h-18 bg-purple-400/30 rounded-full animate-float"></div>
                </div>
              </div>
            </div>

            {/* Right side - Login card */}
            <div className="flex justify-center">
              <Card className="w-full max-w-md glass-dark border-violet-500/20 shadow-2xl rounded-3xl interactive-element card-animated animate-fade-in-right animate-delay-300">
                <div className="p-8">
                  <h2 className="text-2xl font-black text-white text-center mb-6 text-shadow animate-text-reveal animate-delay-500">
                    Account Login
                  </h2>
                  
                  {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg animate-bounce-in">
                      <p className="text-red-400 text-sm text-center">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="animate-stagger-fade-in animate-delay-700">
                      <div className="relative form-group">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60 transition-all duration-300" />
                        <Input 
                          type="email"
                          placeholder="your.email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-12 pl-10 glass border-white/20 text-white placeholder:text-white/60 rounded-xl text-sm font-medium focus:border-white/40 form-input transition-all duration-300"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="animate-stagger-fade-in animate-delay-800">
                      <div className="relative form-group">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60 transition-all duration-300" />
                        <Input 
                          type="password"
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full h-12 pl-10 glass border-white/20 text-white placeholder:text-white/60 rounded-xl text-sm font-medium focus:border-white/40 form-input transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center animate-stagger-fade-in animate-delay-900">
                      <input 
                        type="checkbox" 
                        id="remember" 
                        className="mr-3 w-4 h-4 accent-violet-500 rounded transition-all duration-300 hover:scale-110"
                      />
                      <label htmlFor="remember" className="text-white/80 font-medium text-sm hover:text-white transition-colors duration-300">
                        Remember Me
                      </label>
                    </div>

                    <Button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-14 btn-gradient-alt text-white font-black text-lg rounded-2xl mt-6 btn-animated hover-pulse group transition-all duration-300 animate-stagger-fade-in animate-delay-1000"
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Signing in...</span>
                        </div>
                      ) : (
                        'Login to your Account'
                      )}
                    </Button>
                  </form>


                  <div className="mt-6 text-center">
                    <p className="text-white/70 font-medium text-sm">
                      New to DevFolio?{" "}
                      <button 
                        onClick={handleJoinCommunity}
                        className="gradient-text-alt hover:underline font-bold transition-all duration-300 hover:scale-110 inline-block cursor-pointer"
                      >
                        Join the Community
                      </button>
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Features Preview Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 text-shadow-lg">
              Why Choose <span className="text-violet-300">DevFolio?</span>
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
              Built for everyone to showcase amazing projects and connect with peers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass border-white/10 p-8 text-center rounded-3xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl group-hover:scale-110 transition-all duration-300">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 text-shadow">Project Showcase</h3>
              <p className="text-white/90 text-sm leading-relaxed font-medium">
                Display your best work with rich media support, GitHub integration, and live demo links
              </p>
            </Card>

            <Card className="glass border-white/10 p-8 text-center rounded-3xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl group-hover:scale-110 transition-all duration-300">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 text-shadow">Social Engagement</h3>
              <p className="text-white/90 text-sm leading-relaxed font-medium">
                Like, comment, and connect with fellow creators. Build your professional network
              </p>
            </Card>

            <Card className="glass border-white/10 p-8 text-center rounded-3xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl group-hover:scale-110 transition-all duration-300">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 text-shadow">Open to All</h3>
              <p className="text-white/90 text-sm leading-relaxed font-medium">
                Secure authentication. Connect with verified users and faculty
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-400 mx-auto mb-4"></div>
              <p className="text-white/70">Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <HomePageContent />;
}
