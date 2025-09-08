'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Project, User } from '@/lib/firestore-types';
import { projectOperations, userOperations } from '@/lib/firestore-operations';
import { ChevronRight, Loader2, RefreshCw } from 'lucide-react';

function FeedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [authors, setAuthors] = useState<Record<string, User>>({});
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [newProjectId, setNewProjectId] = useState<string | null>(null);
  const [generatingProjects, setGeneratingProjects] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const ITEMS_PER_PAGE = 6;

  const loadProjects = async (pageNum: number, append = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      console.log('🔄 Feed: About to call projectOperations.getProjects...');
      const fetchedProjects = await projectOperations.getProjects({
        limit: ITEMS_PER_PAGE,
        orderBy: 'createdAt',
        orderDirection: 'desc'
      });

      if (!fetchedProjects) {
        throw new Error('Failed to fetch projects');
      }

      console.log('🔄 Feed: Loaded projects:', fetchedProjects.length, fetchedProjects);
      console.log('🔄 Feed: First project structure:', fetchedProjects[0]);

      if (append) {
        const newProjects = [...(fetchedProjects as unknown as Project[])];
        console.log('🔄 Feed: Appending projects:', newProjects.length, newProjects.map(p => ({ id: p.id, title: p.title })));
        setProjects(prev => [...prev, ...newProjects]);
      } else {
        const newProjects = fetchedProjects as unknown as Project[];
        console.log('🔄 Feed: Setting projects:', newProjects.length, newProjects.map(p => ({ id: p.id, title: p.title })));
        setProjects(newProjects);
      }

      // Load authors for the projects
      const userIds = [...new Set(fetchedProjects.map((p: unknown) => (p as Project).userId))];
      console.log('🔄 Feed: Loading authors for user IDs:', userIds);
      const authorsData: Record<string, User> = {};
      
      for (const userId of userIds) {
        try {
          const user = await userOperations.getUser(userId as string);
          if (user) {
            authorsData[userId as string] = user as unknown as User;
            console.log('✅ Feed: Loaded author for', userId, user);
          } else {
            console.log('❌ Feed: No author found for', userId);
          }
        } catch (error) {
          console.error(`Error loading user ${userId}:`, error);
        }
      }
      
      console.log('🔄 Feed: Setting authors:', Object.keys(authorsData));
      setAuthors(prev => ({ ...prev, ...authorsData }));
      setHasMore(fetchedProjects.length === ITEMS_PER_PAGE);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
  console.log('🔄 Feed: Component mounted, loading projects...');
  loadProjects(1);
  }, []);

  // Removed refresh logic based on searchParams to prevent random feed reloads

  // Force refresh on every page load (more aggressive approach)
  useEffect(() => {
    // Removed automatic route change refresh
  }, [router]);

  // Refresh feed when user returns to the page (e.g., after creating a project)
  useEffect(() => {
  // Removed all automatic and periodic refresh logic
  // Feed will only refresh on explicit user actions
  return () => {};
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadProjects(nextPage, true);
  };

  const handleLike = () => {
    // Refresh the current page to get updated like counts
    loadProjects(1);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    try {
      await loadProjects(1, false);
    } catch (error) {
      console.error('Error refreshing feed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const generateRandomProjects = async () => {
    if (generatingProjects) return; // Prevent multiple calls
    
    try {
      setGeneratingProjects(true);
      console.log('🎲 Feed: Starting to generate random projects...');
      const response = await fetch('/api/generate-projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: 5 }),
      });

      console.log('🎲 Feed: API response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Feed: Generated projects:', data.message);
        // Refresh the feed to show new projects
        console.log('🔄 Feed: Refreshing feed to show new projects...');
        await handleRefresh();
      } else {
        console.error('❌ Feed: Failed to generate projects, status:', response.status);
      }
    } catch (error) {
      console.error('❌ Feed: Error generating projects:', error);
    } finally {
      setGeneratingProjects(false);
    }
  };  if (loading) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl lg:text-5xl font-black text-white mb-6 text-shadow-lg animate-fade-in-up text-gradient-animated">
                Project Feed
              </h1>
              <div className="flex items-center justify-center animate-fade-in-up animate-delay-300">
                {mounted && <Loader2 className="w-8 h-8 animate-spin text-violet-400" />}
                <span className={`text-white/70 ${mounted ? 'ml-2' : ''}`}>Loading projects...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <h1 className="text-3xl lg:text-5xl font-black text-white text-shadow-lg">
                Project Feed
              </h1>
              <Button
                onClick={handleRefresh}
                disabled={refreshing}
                variant="outline"
                size="sm"
                className="border-violet-500/30 text-violet-300 hover:bg-violet-500/10"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </Button>
              <Button
                onClick={generateRandomProjects}
                disabled={generatingProjects}
                variant="outline"
                size="sm"
                className="border-green-500/30 text-green-300 hover:bg-green-500/10"
              >
                {generatingProjects ? (
                  <>
                    {mounted && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Generating...
                  </>
                ) : (
                  '🎲 Add Random Projects'
                )}
              </Button>
            </div>
            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Discover amazing projects from the community. Like, comment, and get inspired!
            </p>
          </div>

          {newProjectId && (
            <div className="text-center mb-8">
              <div className="glass-dark p-6 rounded-3xl border-green-500/20 max-w-md mx-auto">
                <p className="text-green-400 mb-4">🎉 Project created successfully! It should appear at the top of the feed.</p>
                <Button 
                  onClick={handleRefresh}
                  className="bg-green-500 hover:bg-green-600 text-white"
                  size="sm"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Feed
                </Button>
              </div>
            </div>
          )}

          {error && (
            <div className="text-center mb-8">
              <div className="glass-dark p-6 rounded-3xl border-red-500/20 max-w-md mx-auto">
                <p className="text-red-400">{error}</p>
                <Button 
                  onClick={() => loadProjects(1)} 
                  className="mt-4"
                  variant="outline"
                >
                  Try Again
                </Button>
              </div>
            </div>
          )}

          {projects.length === 0 && !loading ? (
            <div className="text-center">
              <div className="glass-dark p-8 rounded-3xl border-violet-500/20 max-w-md mx-auto">
                <p className="text-white/70 text-lg">
                  No projects found. Be the first to share your amazing project!
                </p>
              </div>
            </div>
          ) : (
            <>
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.id} 
                className="animate-stagger-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProjectCard
                  project={project}
                  author={authors[project.userId]}
                  onLike={() => loadProjects(1)} // Refresh to get updated counts
                />
              </div>
            ))}
          </div>              {/* Load More Button */}
              {hasMore && (
                <div className="text-center">
                  <Button
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="btn-gradient px-8 py-3"
                  >
                    {loadingMore ? (
                      <>
                        {mounted && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                        Loading...
                      </>
                    ) : (
                      <>
                        <ChevronRight className="w-4 h-4 mr-2" />
                        Load More
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FeedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-400 mx-auto mb-4"></div>
              <p className="text-white/70">Loading feed...</p>
            </div>
          </div>
        </div>
      </div>
    }>
      <FeedContent />
    </Suspense>
  );
}
