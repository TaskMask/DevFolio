'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Loader2 } from 'lucide-react';
import { createComment } from '@/lib/firebase-actions';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

const commentSchema = z.object({
  text: z.string().min(1, 'Comment cannot be empty').max(500, 'Comment must be less than 500 characters'),
});

type CommentFormData = z.infer<typeof commentSchema>;

interface CommentBoxProps {
  projectId: string;
  onCommentAdded?: () => void;
}

export default function CommentBox({ projectId, onCommentAdded }: CommentBoxProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
  });

  const onSubmit = async (data: CommentFormData) => {
    if (!user) {
      router.push('/auth');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('text', data.text);
      formData.append('projectId', projectId);
      formData.append('userId', user.uid);

      const result = await createComment(formData);
      
      if (result.error) {
        setError(result.error);
      } else {
        reset();
        onCommentAdded?.();
      }
    } catch (error) {
      console.error('Error creating comment:', error);
      setError('Failed to create comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <Card className="glass-dark border-violet-500/20">
        <CardContent className="p-6">
          <div className="text-center">
            <p className="text-white/70 mb-4">
              Please sign in to leave a comment
            </p>
            <Button 
              onClick={() => router.push('/auth')}
              className="btn-gradient"
            >
              Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-dark border-violet-500/20">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            {user.photoURL ? (
              <Image
                src={user.photoURL}
                alt={user.displayName || 'User'}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <span className="text-white font-bold text-sm">
                {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
              </span>
            )}
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="flex-1">
            <div className="mb-4">
              <textarea
                {...register('text')}
                placeholder="Share your thoughts about this project..."
                className="w-full p-4 bg-black/30 border border-violet-500/30 rounded-lg text-white placeholder:text-white/60 resize-none focus:outline-none focus:border-violet-400/50 focus:ring-1 focus:ring-violet-400/20"
                rows={4}
                disabled={isSubmitting}
              />
              {errors.text && (
                <p className="text-red-400 text-sm mt-1">{errors.text.message}</p>
              )}
              {error && (
                <p className="text-red-400 text-sm mt-1">{error}</p>
              )}
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-white/60 text-sm">
                {user.displayName || user.email}
              </span>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="btn-gradient px-6"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Posting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Post Comment
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

