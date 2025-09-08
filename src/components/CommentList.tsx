'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Comment, User } from '@/lib/firestore-types';
import { commentOperations, userOperations } from '@/lib/firestore-operations';
import { ChevronDown, Loader2, MessageCircle } from 'lucide-react';

interface CommentListProps {
  projectId: string;
  onCommentCountChange?: (count: number) => void;
}

export default function CommentList({ projectId, onCommentCountChange }: CommentListProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [authors, setAuthors] = useState<Record<string, User>>({});
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  console.log('🔄 CommentList: Component mounted for projectId:', projectId);

  const ITEMS_PER_PAGE = 10;

  // Add a simple test to verify the component is working
  useEffect(() => {
    console.log('🔄 CommentList: Component is definitely mounted and useEffect is running');
  }, []);

  const loadComments = useCallback(async (page = 1, append = false) => {
    try {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      const fetchedComments = await commentOperations.getComments(projectId, {
        limit: ITEMS_PER_PAGE,
        orderBy: 'createdAt',
        orderDirection: 'desc'
      });

      if (!fetchedComments) {
        throw new Error('Failed to fetch comments');
      }

      console.log('🔄 CommentList: Loaded comments for project', projectId, ':', fetchedComments.length, fetchedComments);

      if (append) {
        setComments(prev => [...prev, ...(fetchedComments as unknown as Comment[])]);
      } else {
        setComments(fetchedComments as unknown as Comment[]);
      }

      // Load authors for the comments
      const userIds = [...new Set(fetchedComments.map(c => (c as unknown as Comment).userId))];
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

      setAuthors(prev => ({ ...prev, ...authorsData }));
      setHasMore(fetchedComments.length === ITEMS_PER_PAGE);
      
      // Notify parent of comment count
      onCommentCountChange?.(fetchedComments.length);
    } catch (error) {
      console.error('Error loading comments:', error);
      setError('Failed to load comments. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [projectId, onCommentCountChange]);

  useEffect(() => {
  console.log('🔄 CommentList: useEffect triggered for projectId:', projectId);
  console.log('🔄 CommentList: About to call loadComments(1)');
  loadComments(1);
  }, [projectId, loadComments]);

  const handleLoadMore = () => {
    const nextPage = Math.floor(comments.length / ITEMS_PER_PAGE) + 1;
    loadComments(nextPage, true);
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const commentDate = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - commentDate.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes}m ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours}h ago`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days}d ago`;
    } else {
      return commentDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-violet-400" />
        <span className="ml-2 text-white/70">Loading comments...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="glass-dark p-6 rounded-3xl border-red-500/20 max-w-md mx-auto">
          <p className="text-red-400 mb-4">{error}</p>
          <Button 
            onClick={() => loadComments(1)} 
            variant="outline"
            size="sm"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="glass-dark p-8 rounded-3xl border-violet-500/20 max-w-md mx-auto">
          <MessageCircle className="w-12 h-12 text-violet-400 mx-auto mb-4" />
          <p className="text-white/70 text-lg mb-2">No comments yet</p>
          <p className="text-white/50 text-sm">Be the first to share your thoughts!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const author = authors[comment.userId];
        return (
          <Card key={comment.id} className="glass-dark border-violet-500/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  {author?.image ? (
                    <Image
                      src={author.image}
                      alt={author.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-white font-bold text-sm">
                      {author?.name?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-white font-semibold">
                      {author?.name || 'Unknown User'}
                    </h4>
                    <span className="text-white/50 text-sm">
                      @{author?.handle || 'unknown'}
                    </span>
                    <span className="text-white/40 text-sm">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  
                  <p className="text-white/80 leading-relaxed">
                    {comment.text}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {hasMore && (
        <div className="text-center pt-4">
          <Button
            onClick={handleLoadMore}
            disabled={loadingMore}
            variant="outline"
            className="border-violet-500/30 text-violet-300 hover:bg-violet-500/10"
          >
            {loadingMore ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Loading...
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                Load More Comments
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
