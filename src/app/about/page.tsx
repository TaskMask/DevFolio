'use client';

import ClientOnlyNavigation from '@/components/ClientOnlyNavigation';
import CursorTracker from '@/components/CursorTracker';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, Heart, Users, Code2, Zap, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <CursorTracker />
      <ClientOnlyNavigation />
      
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 float-element rounded-full animate-float animate-breathe"></div>
        <div className="absolute top-40 right-20 w-32 h-32 float-element rounded-full animate-float-delay animate-pulse-slow"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 float-element rounded-full animate-float animate-glow"></div>
      </div>

      <div className="relative z-10 page-content">
        <div className="container mx-auto px-6 py-16">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 text-shadow-lg animate-fade-in-up">
              About <span className="text-gradient-animated">DevFolio</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
              A modern portfolio platform where developers showcase their projects, connect with the community, and inspire each other.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            
            {/* What is DevFolio */}
            <Card className="glass-dark border-violet-500/20 animate-fade-in-left">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Code2 className="h-8 w-8 text-violet-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">What is DevFolio?</h2>
                </div>
                <p className="text-white/80 leading-relaxed mb-4">
                  DevFolio is a comprehensive platform designed for developers, students, and creators to showcase their coding projects in a beautiful, interactive format.
                </p>
                <p className="text-white/70 leading-relaxed">
                  Whether you&apos;re building your first portfolio or you&apos;re an experienced developer looking to share your latest creations, DevFolio provides the perfect space to display your work and connect with like-minded individuals.
                </p>
              </CardContent>
            </Card>

            {/* Key Features */}
            <Card className="glass-dark border-violet-500/20 animate-fade-in-right">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Sparkles className="h-8 w-8 text-violet-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">Key Features</h2>
                </div>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mr-3"></div>
                    Beautiful project showcases with live demos
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mr-3"></div>
                    Community interaction through likes and comments
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mr-3"></div>
                    Easy project discovery and exploration
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mr-3"></div>
                    Seamless authentication with Google or email
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mr-3"></div>
                    Responsive design for all devices
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Technology Stack */}
          <Card className="glass-dark border-violet-500/20 mb-16 animate-fade-in-up">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Zap className="h-8 w-8 text-violet-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Built with Modern Technology</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-xl p-4 mb-3">
                    <Code2 className="h-8 w-8 text-violet-400 mx-auto" />
                  </div>
                  <h3 className="text-white font-semibold">Next.js 15</h3>
                  <p className="text-white/60 text-sm">React framework with Turbopack</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl p-4 mb-3">
                    <Shield className="h-8 w-8 text-orange-400 mx-auto" />
                  </div>
                  <h3 className="text-white font-semibold">Firebase</h3>
                  <p className="text-white/60 text-sm">Authentication & Database</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 mb-3">
                    <Sparkles className="h-8 w-8 text-blue-400 mx-auto" />
                  </div>
                  <h3 className="text-white font-semibold">TypeScript</h3>
                  <p className="text-white/60 text-sm">Type-safe development</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 mb-3">
                    <Users className="h-8 w-8 text-green-400 mx-auto" />
                  </div>
                  <h3 className="text-white font-semibold">Tailwind CSS</h3>
                  <p className="text-white/60 text-sm">Beautiful, responsive design</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community & Values */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <Card className="glass-dark border-violet-500/20 animate-fade-in-left animate-delay-300">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Users className="h-8 w-8 text-violet-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">Our Community</h2>
                </div>
                <p className="text-white/80 leading-relaxed mb-4">
                  DevFolio brings together developers from all backgrounds - students learning their first programming language, professionals working on cutting-edge projects, and hobbyists building for fun.
                </p>
                <p className="text-white/70 leading-relaxed">
                  We believe in the power of sharing knowledge, providing constructive feedback, and celebrating each other&apos;s achievements in the world of code.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-dark border-violet-500/20 animate-fade-in-right animate-delay-400">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Heart className="h-8 w-8 text-red-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">Open Source</h2>
                </div>
                <p className="text-white/80 leading-relaxed mb-4">
                  DevFolio is built with ❤️ and is open for contributions. We welcome developers who want to help improve the platform and add new features.
                </p>
                <p className="text-white/70 leading-relaxed mb-6">
                  Whether it&apos;s fixing bugs, adding features, or improving documentation, every contribution makes DevFolio better for everyone.
                </p>
                <Button className="btn-gradient" asChild>
                  <a href="https://github.com/TaskMask/DevFolio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center">
                    <Github className="h-4 w-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Get Started */}
          <Card className="glass-dark border-violet-500/20 text-center animate-fade-in-up animate-delay-500">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-white/80 leading-relaxed mb-6 max-w-2xl mx-auto">
                Join our growing community of developers and start showcasing your projects today. It&apos;s free, easy to use, and designed to help you shine.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="btn-gradient" asChild>
                  <Link href="/auth" className="inline-flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    Join DevFolio
                  </Link>
                </Button>
                <Button variant="outline" className="border-violet-500/30 text-violet-300 hover:bg-violet-500/10" asChild>
                  <Link href="/explore" className="inline-flex items-center">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Explore Projects
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
