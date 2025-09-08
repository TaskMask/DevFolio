'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Project, User } from '@/lib/firestore-types';
import { projectOperations } from '@/lib/firestore-operations';
import { Dialog, DialogTrigger, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Github, ExternalLink, Calendar, User as UserIcon } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { toggleLike } from '@/lib/firebase-actions';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

interface ProjectCardProps {
  project: Project;
  author?: User;
  onLike?: () => void;
}

export default function ProjectCard({ project, author, onLike }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const handleDelete = async () => {
    if (!user || user.uid !== project.userId) return;
    setIsDeleting(true);
    try {
      await projectOperations.deleteProject(project.id);
      if (typeof window !== 'undefined') {
        window.location.reload();
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    } finally {
      setIsDeleting(false);
      setDialogOpen(false);
    }
  };
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(project.likeCount);
  const [isLiking, setIsLiking] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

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
      await toggleLike(project.id, user.uid);
      // Fetch updated project data to ensure like count is correct
      const updatedProject = await projectOperations.getProject(project.id);
      if (updatedProject && typeof updatedProject.likeCount === 'number') {
        setLikeCount(updatedProject.likeCount);
      }
      onLike?.();
    } catch (error) {
      // Revert optimistic update on error
      setIsLiked(previousIsLiked);
      setLikeCount(previousLikeCount);
      console.error('Error toggling like:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  const handleProjectClick = () => {
    router.push(`/project/${project.id}`);
  };

  return (
    <Card className="glass-dark border-violet-500/20 hover:border-violet-400/40 transition-all duration-500 hover:scale-[1.02] cursor-pointer group card-animated hover-lift relative">
      {user && user.uid === project.userId && (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2 z-10"
              onClick={(e) => { e.stopPropagation(); setDialogOpen(true); }}
              disabled={isDeleting}
            >
              {isDeleting ? <Loader2 className="animate-spin w-4 h-4" /> : 'Delete'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm mx-auto text-center">
            <h3 className="text-lg font-bold mb-2">Delete Project?</h3>
            <p className="mb-4 text-white/70">Are you sure you want to delete <span className="font-semibold text-violet-300">{project.title}</span>? This action cannot be undone.</p>
            <div className="flex gap-4 justify-center">
              <DialogClose asChild>
                <Button variant="outline" size="sm" disabled={isDeleting}>Cancel</Button>
              </DialogClose>
              <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? <Loader2 className="animate-spin w-4 h-4" /> : 'Delete'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
      <CardContent className="p-0">
        {/* Project Image */}
        {project.imageUrl && (
          <div 
            className="relative h-48 w-full overflow-hidden rounded-t-lg cursor-pointer"
            onClick={handleProjectClick}
          >
            <Image
              src={project.imageUrl}
              alt={project.title}
              width={400}
              height={192}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              unoptimized={true}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
            {/* Hover overlay with project info */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-sm font-medium">Click to view details</p>
              </div>
            </div>
          </div>
        )}

        <div className="p-6">
          {/* Project Title */}
          <h3 
            className="text-xl font-bold text-white mb-2 cursor-pointer hover:text-violet-300 transition-colors duration-300 group-hover:text-gradient-animated"
            onClick={handleProjectClick}
          >
            {project.title}
          </h3>

          {/* Project Description */}
          <p className="text-white/70 text-sm mb-4 line-clamp-3 group-hover:text-white/90 transition-colors duration-300">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs rounded-full font-medium hover:bg-violet-500/30 hover:border-violet-400/50 hover:text-violet-200 transition-all duration-300 hover:scale-105 cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Author Info */}
          {author && (
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                {author.image ? (
                  <Image
                    src={author.image}
                    alt={author.name}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-4 h-4 text-white" />
                )}
              </div>
              <div>
                <p className="text-white text-sm font-medium">{author.name}</p>
                <p className="text-white/60 text-xs">@{author.handle}</p>
              </div>
            </div>
          )}

          {/* Stats and Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(project.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                <span>{project.commentCount}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Like Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                disabled={isLiking}
                className={`flex items-center gap-1 px-3 py-1 h-auto transition-all duration-300 hover:scale-110 btn-animated ${
                  isLiked 
                    ? 'text-red-400 hover:text-red-300 animate-pulse' 
                    : 'text-white/60 hover:text-white hover:bg-red-500/20'
                }`}
              >
                <Heart 
                  className={`w-4 h-4 transition-all duration-300 ${
                    isLiked ? 'fill-current scale-110' : 'hover:scale-110'
                  }`} 
                />
                <span className="font-medium">{likeCount}</span>
              </Button>

              {/* External Links */}
              <div className="flex items-center gap-1">
                {project.githubUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="p-2 h-auto text-white/60 hover:text-white"
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </Button>
                )}
                {project.demoUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="p-2 h-auto text-white/60 hover:text-white"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

