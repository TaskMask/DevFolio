'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";
import CommentBox from "@/components/CommentBox";
import CommentList from "@/components/CommentList";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Project, User } from '@/lib/firestore-types';
import { projectOperations, userOperations } from '@/lib/firestore-operations';
import { Heart, MessageCircle, Github, ExternalLink, Calendar, User as UserIcon, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { toggleLike } from '@/lib/firebase-actions';

export default function ProjectPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { user } = useAuth();
  
  console.log('🔄 ProjectPage: Component mounted with id:', id);
  
  const [project, setProject] = useState<Project | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [commentListRefreshKey, setCommentListRefreshKey] = useState(0);
  const [isLiking, setIsLiking] = useState(false);

  useEffect(() => {
    const loadProject = async () => {
      try {
        setLoading(true);
        setError(null);

        const projectData = await projectOperations.getProject(id);
        if (!projectData) {
          setError('Project not found');
          return;
        }

        setProject(projectData as unknown as Project);
        setLikeCount((projectData as unknown as Project).likeCount);
        setCommentCount((projectData as unknown as Project).commentCount);

        // Load author
        const authorData = await userOperations.getUser((projectData as unknown as Project).userId);
        setAuthor(authorData as unknown as User);

        // Check if current user has liked this project
        if (user) {
          // TODO: Implement check if user has liked
          setIsLiked(false);
        }
      } catch (error) {
        console.error('Error loading project:', error);
        setError('Failed to load project. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProject();
    }
  }, [id, user]);

  useEffect(() => {
    console.log('🔄 ProjectPage: CommentList should be rendered with projectId:', id);
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      router.push('/auth');
      return;
    }

    setIsLiking(true);
    const previousLikeCount = likeCount;
    const previousIsLiked = isLiked;

    // Optimistic update
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);

    try {
      await toggleLike(id, user.uid);
    } catch (error) {
      // Revert optimistic update on error
      setIsLiked(previousIsLiked);
      setLikeCount(previousLikeCount);
      console.error('Error toggling like:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleCommentAdded = () => {
  setCommentCount(prev => prev + 1);
  setCommentListRefreshKey(prev => prev + 1);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-violet-400 mx-auto mb-4" />
                <p className="text-white/70">Loading project...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        <div className="relative z-10 page-content">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <div className="glass-dark p-8 rounded-3xl border-red-500/20 max-w-md mx-auto">
                  <p className="text-red-400 text-lg mb-4">{error || 'Project not found'}</p>
                  <Button 
                    onClick={() => router.push('/feed')}
                    variant="outline"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Feed
                  </Button>
                </div>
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
        <div className="absolute top-24 right-12 w-24 h-24 float-element rounded-full animate-float animate-breathe"></div>
        <div className="absolute bottom-32 left-12 w-28 h-28 float-element rounded-full animate-float-delay animate-glow"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 float-element rounded-full animate-float animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 page-content">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <div className="mb-8">
            <Button 
              onClick={() => router.push('/feed')}
              variant="ghost"
              className="text-white/70 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Feed
            </Button>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Project Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl lg:text-5xl font-black text-white mb-6 text-shadow-lg">
                {project.title}
              </h1>
              
              {/* Author Info */}
              {author && (
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    {author.image ? (
                      <Image
                        src={author.image}
                        alt={author.name}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <UserIcon className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">{author.name}</p>
                    <p className="text-white/60 text-sm">@{author.handle}</p>
                  </div>
                </div>
              )}

              {/* Project Stats */}
              <div className="flex items-center justify-center gap-6 text-white/60 text-sm mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(project.createdAt)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{commentCount} comments</span>
                </div>
              </div>

              {/* External Links */}
              <div className="flex items-center justify-center gap-4 mb-8">
                {project.githubUrl && (
                  <Button
                    variant="outline"
                    asChild
                    className="border-violet-500/30 text-violet-300 hover:bg-violet-500/10"
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                )}
                {project.demoUrl && (
                  <Button
                    variant="outline"
                    asChild
                    className="border-violet-500/30 text-violet-300 hover:bg-violet-500/10"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>

            {/* Project Image */}
            {/* Project Image */}
            {project.imageUrl && (
              <div className="mb-12">
                <div className="relative h-96 w-full overflow-hidden rounded-3xl">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    width={800}
                    height={384}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>
            )}            {/* Project Description */}
            <Card className="glass-dark border-violet-500/20 mb-12">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">About This Project</h2>
                <p className="text-white/80 leading-relaxed text-lg">
                  {project.description}
                </p>
              </CardContent>
            </Card>

            {/* Tech Stack */}
            <Card className="glass-dark border-violet-500/20 mb-12">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Tech Stack</h2>
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-violet-500/20 text-violet-300 text-sm rounded-full border border-violet-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Like Button */}
            <div className="text-center mb-12">
              <Button
                onClick={handleLike}
                disabled={isLiking}
                className={`px-8 py-3 text-lg ${
                  isLiked 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'btn-gradient'
                }`}
              >
                <Heart 
                  className={`w-5 h-5 mr-2 ${isLiked ? 'fill-current' : ''}`} 
                />
                {isLiking ? 'Liking...' : `${likeCount} ${likeCount === 1 ? 'Like' : 'Likes'}`}
              </Button>
            </div>

            {/* Comments Section */}
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white text-center">
                Comments ({commentCount})
              </h2>
              
              <CommentBox 
                projectId={id} 
                onCommentAdded={handleCommentAdded}
              />
              
              <CommentList 
                key={commentListRefreshKey}
                projectId={id}
                onCommentCountChange={setCommentCount}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
