'use client';

import { useState, useEffect, useMemo } from 'react';
import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Project, User } from '@/lib/firestore-types';
import { projectOperations, userOperations } from '@/lib/firestore-operations';
import { Search, Filter, TrendingUp, Loader2, X } from 'lucide-react';

const TECH_STACK_OPTIONS = [
  'React', 'Vue', 'Angular', 'Next.js', 'Node.js', 'Express', 'Python', 'Django', 'Flask',
  'Java', 'Spring', 'C#', '.NET', 'PHP', 'Laravel', 'Ruby', 'Rails', 'Go', 'Rust',
  'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Bootstrap', 'SASS', 'SCSS',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'AWS', 'Docker', 'Kubernetes',
  'GraphQL', 'REST API', 'WebSocket', 'Socket.io', 'JWT', 'OAuth', 'Stripe', 'PayPal'
];

export default function ExplorePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [authors, setAuthors] = useState<Record<string, User>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const [error, setError] = useState<string | null>(null);

  const loadProjects = async (orderBy: 'createdAt' | 'likeCount' = 'createdAt') => {
    try {
      setLoading(true);
      setError(null);

      const fetchedProjects = await projectOperations.getProjects({
        limit: 50,
        orderBy,
        orderDirection: 'desc'
      });

      if (!fetchedProjects) {
        throw new Error('Failed to fetch projects');
      }

      setProjects(fetchedProjects as unknown as Project[]);

      // Load authors for the projects
      const userIds = [...new Set(fetchedProjects.map(p => (p as unknown as Project).userId))];
      const authorsData: Record<string, User> = {};
      
      for (const userId of userIds) {
        try {
          const user = await userOperations.getUser(userId as string);
          if (user) {
            authorsData[userId] = user as unknown as User;
          }
        } catch (error) {
          console.error(`Error loading user ${userId}:`, error);
        }
      }

      setAuthors(authorsData);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some(tech => tech.toLowerCase().includes(query))
      );
    }

    // Filter by tech stack
    if (selectedTech.length > 0) {
      filtered = filtered.filter(project =>
        selectedTech.some(tech => project.techStack.includes(tech))
      );
    }

    // Filter by tab
    if (activeTab === 'trending') {
      // Get projects from last 7 days with most likes
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      filtered = filtered.filter(project => 
        new Date(project.createdAt) >= sevenDaysAgo
      ).sort((a, b) => b.likeCount - a.likeCount);
    }

    return filtered;
  }, [projects, searchQuery, selectedTech, activeTab]);

  const handleTechToggle = (tech: string) => {
    setSelectedTech(prev =>
      prev.includes(tech)
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTech([]);
    setActiveTab('all');
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === 'trending') {
      loadProjects('likeCount');
    } else {
      loadProjects('createdAt');
    }
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <CursorTracker />
        <ClientOnlyNavigation />
      
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-24 h-24 float-element rounded-full animate-float animate-glow"></div>
        <div className="absolute bottom-40 left-20 w-28 h-28 float-element rounded-full animate-float-delay animate-breathe"></div>
        <div className="absolute top-1/2 right-1/4 w-18 h-18 float-element rounded-full animate-float animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 page-content">
        <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
            <h1 className="text-3xl lg:text-5xl font-black text-white mb-6 text-shadow-lg animate-fade-in-up text-gradient-animated">
              Explore Projects
            </h1>
            <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto animate-fade-in-up animate-delay-200">
              Discover amazing projects from the community and get inspired!
            </p>
          </div>

          {/* Search and Filter Section */}
          <Card className="glass-dark border-violet-500/20 mb-8">
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-violet-400" />
                  <Input
                    type="text"
                    placeholder="Search projects by title, description, or tech stack..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-black/30 border-violet-500/30 text-white placeholder:text-white/60"
                  />
                </div>

                {/* Tech Stack Filter */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="h-4 w-4 text-violet-400" />
                    <span className="text-white font-medium">Filter by Tech Stack:</span>
                    {selectedTech.length > 0 && (
                      <Button
                        onClick={clearFilters}
                        variant="ghost"
                        size="sm"
                        className="text-violet-300 hover:text-white"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Clear
                      </Button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {TECH_STACK_OPTIONS.map((tech) => (
                      <button
                        key={tech}
                        onClick={() => handleTechToggle(tech)}
                        className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                          selectedTech.includes(tech)
                            ? 'bg-violet-500 text-white border-violet-400'
                            : 'bg-violet-500/20 text-violet-300 border-violet-500/30 hover:bg-violet-500/30'
                        }`}
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={handleTabChange} className="mb-8">
            <TabsList className="glass-dark border-violet-500/20">
              <TabsTrigger value="all" className="data-[state=active]:bg-violet-500/20">
                All Projects
              </TabsTrigger>
              <TabsTrigger value="trending" className="data-[state=active]:bg-violet-500/20">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trending (7 days)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              {renderProjects()}
            </TabsContent>

            <TabsContent value="trending" className="mt-6">
              {renderProjects()}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );

  function renderProjects() {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
          <span className="ml-2 text-white/70">Loading projects...</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12">
          <div className="glass-dark p-6 rounded-3xl border-red-500/20 max-w-md mx-auto">
            <p className="text-red-400 mb-4">{error}</p>
            <Button 
              onClick={() => loadProjects()} 
              variant="outline"
            >
              Try Again
            </Button>
          </div>
        </div>
      );
    }

    if (filteredProjects.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="glass-dark p-8 rounded-3xl border-violet-500/20 max-w-md mx-auto">
            <p className="text-white/70 text-lg mb-2">
              {searchQuery || selectedTech.length > 0 
                ? 'No projects match your filters' 
                : 'No projects found'
              }
            </p>
            <p className="text-white/50 text-sm">
              {searchQuery || selectedTech.length > 0 
                ? 'Try adjusting your search or filters' 
                : 'Be the first to share your amazing project!'
              }
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            author={authors[project.userId]}
          />
        ))}
      </div>
    );
  }
}
