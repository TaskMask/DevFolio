'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Code2, 
  Search, 
  User, 
  Home, 
  Star, 
  Plus,
  LogOut,
  UserCircle,
  Info
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { User as FirebaseUser } from "firebase/auth";

export default function Navigation() {
  const { user: firebaseUser, logout: firebaseLogout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Use Firebase user
  const currentUser: FirebaseUser | null = firebaseUser;
  const isLoading = !firebaseUser;

  const handleSignOut = async () => {
    try {
      await firebaseLogout();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Helper function to get user display name
  const getUserDisplayName = (user: typeof currentUser) => {
    if (!user) return 'User';
    if ('displayName' in user && user.displayName && typeof user.displayName === 'string') {
      return user.displayName.split(' ')[0];
    }
    if ('name' in user && user.name && typeof user.name === 'string') {
      return user.name.split(' ')[0];
    }
    return 'User';
  };

  // Helper function to get full user name
  const getUserFullName = (user: typeof currentUser) => {
    if (!user) return 'User';
    if ('displayName' in user && user.displayName && typeof user.displayName === 'string') {
      return user.displayName;
    }
    if ('name' in user && user.name && typeof user.name === 'string') {
      return user.name;
    }
    return 'User';
  };

  // Helper function to get user email
  const getUserEmail = (user: typeof currentUser) => {
    if (!user) return '';
    return user.email || '';
  };

  return (
    <header className="floating-navbar">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-2 interactive-element shrink-0 hover-glow">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-12">
          <Code2 className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-black text-white tracking-tight hover:text-gradient-animated transition-all duration-300">DevFolio</span>
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
        <Link href="/feed" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20 transition-all duration-300 hover:scale-105 group">
          <Home className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          <span className="text-sm font-semibold">Feed</span>
        </Link>
        <Link href="/explore" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20 transition-all duration-300 hover:scale-105 group">
          <Star className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          <span className="text-sm font-semibold">Explore</span>
        </Link>
        <Link href="/about" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20 transition-all duration-300 hover:scale-105 group">
          <Info className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
          <span className="text-sm font-semibold">About</span>
        </Link>
        {currentUser && (
          <Link href="/project/new" className="interactive-element text-white/90 hover:text-white flex items-center space-x-1.5 px-3 py-1.5 rounded-full hover:bg-violet-500/20 transition-all duration-300 hover:scale-105 group">
            <Plus className="h-4 w-4 group-hover:scale-110 group-hover:rotate-90 transition-all duration-300" />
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
