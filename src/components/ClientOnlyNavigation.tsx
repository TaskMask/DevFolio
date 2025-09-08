'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Code2, 
  Search, 
  User, 
  Star, 
  Plus,
  LogOut,
  UserCircle,
  MessageCircle,
  Info
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { User as FirebaseUser } from "firebase/auth";

function NavigationContent() {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <header className="floating-navbar">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 rounded-lg"></div>
            <span className="text-lg font-black text-white tracking-tight">DevFolio</span>
          </div>
          <div className="w-20 h-10 bg-violet-500/20 rounded-full" />
        </div>
      </header>
    );
  }

  const currentUser = user as FirebaseUser | null;
  const isLoading = false; // Since we're handling loading state above

  const handleSignOut = async () => {
    try {
      await logout();
      setShowUserMenu(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getUserDisplayName = (user: FirebaseUser): string => {
    if (typeof user.displayName === 'string' && user.displayName.trim()) {
      return user.displayName.split(' ')[0];
    }
    if (typeof user.email === 'string') {
      return user.email.split('@')[0];
    }
    return 'User';
  };

  const getUserFullName = (user: FirebaseUser): string => {
    if (typeof user.displayName === 'string' && user.displayName.trim()) {
      return user.displayName;
    }
    if (typeof user.email === 'string') {
      return user.email;
    }
    return 'User';
  };

  const getUserEmail = (user: FirebaseUser): string => {
    return user.email || 'No email';
  };

  return (
    <header className="floating-navbar">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-2 interactive-element shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 rounded-lg flex items-center justify-center">
          <Code2 className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-black text-white tracking-tight">DevFolio</span>
      </Link>
      
      {/* Navigation Links */}
      <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
        <Link href="/feed" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20">
          <MessageCircle className="h-4 w-4" />
          <span className="text-sm font-semibold">Feed</span>
        </Link>
        <Link href="/explore" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20">
          <Star className="h-4 w-4" />
          <span className="text-sm font-semibold">Explore</span>
        </Link>
        <Link href="/about" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20 transition-all duration-300 hover:scale-105 group">
          <Info className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          <span className="text-sm font-semibold">About</span>
        </Link>
        {currentUser && (
          <Link href="/project/new" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20">
            <Plus className="h-4 w-4" />
            <span className="text-sm font-semibold whitespace-nowrap">New Project</span>
          </Link>
        )}
      </nav>

      {/* Mobile Navigation Links */}
      <nav className="flex md:hidden items-center space-x-2">
        <Link href="/feed" className="interactive-element text-white/90 hover:text-white px-2 py-1 rounded hover:bg-violet-500/20 transition-all duration-300">
          Feed
        </Link>
        <Link href="/explore" className="interactive-element text-white/90 hover:text-white px-2 py-1 rounded hover:bg-violet-500/20 transition-all duration-300">
          Explore
        </Link>
        <Link href="/about" className="interactive-element text-white/90 hover:text-white px-2 py-1 rounded hover:bg-violet-500/20 transition-all duration-300">
          About
        </Link>
        {currentUser && (
          <Link href="/project/new" className="interactive-element text-white/90 hover:text-white px-2 py-1 rounded hover:bg-violet-500/20 transition-all duration-300">
            New
          </Link>
        )}
      </nav>

      {/* Search bar */}
      <div className="hidden lg:flex items-center">
        <div className="relative interactive-element">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
          <Input 
            placeholder="Search..."
            className="pl-9 pr-3 py-2 w-44 xl:w-52 bg-black/30 border-violet-500/30 text-white placeholder:text-white/60 rounded-full text-sm font-medium focus:bg-black/40 focus:border-violet-400/60 transition-all duration-500"
          />
        </div>
      </div>

      {/* Auth Button */}
      {isLoading ? (
        <div className="w-20 h-10 bg-violet-500/20 rounded-full animate-pulse" />
      ) : currentUser ? (
        <div className="relative">
          <Button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="btn-gradient-alt text-white font-bold px-4 py-2 rounded-full text-sm shrink-0"
          >
            <UserCircle className="h-4 w-4 mr-1" />
            {getUserDisplayName(currentUser)}
          </Button>
          
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 glass-dark border border-violet-500/20 rounded-lg p-2">
              <div className="px-3 py-2 border-b border-violet-500/20">
                <p className="text-white text-sm font-medium">
                  {getUserFullName(currentUser)}
                </p>
                <p className="text-violet-300 text-xs">{getUserEmail(currentUser)}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center space-x-2 px-3 py-2 text-violet-300 hover:text-white hover:bg-violet-500/20 rounded transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm">Sign Out</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link href="/auth">
          <Button className="btn-gradient-alt text-white font-bold px-4 py-2 rounded-full text-sm shrink-0">
            <User className="h-4 w-4 mr-1" />
            Login
          </Button>
        </Link>
      )}
    </header>
  );
}

export default function ClientOnlyNavigation() {
  return <NavigationContent />;
}
