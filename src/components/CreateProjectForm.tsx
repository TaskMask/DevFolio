'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Github, ExternalLink, Save, AlertCircle, Loader2 } from 'lucide-react';
import { projectFormSchema, type ProjectFormInput } from '@/lib/validations';
import { createProject } from '@/lib/firebase-actions';
import { useAuth } from '@/contexts/AuthContext';
import ImageUpload from './ImageUpload';

interface CreateProjectFormProps {
  className?: string;
}

export default function CreateProjectForm({ className = "" }: CreateProjectFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
  } = useForm<ProjectFormInput>({
    resolver: zodResolver(projectFormSchema),
    mode: 'onChange',
    defaultValues: {
      title: '',
      description: '',
      techStack: '',
      imageUrl: '',
      githubUrl: '',
      demoUrl: '',
    },
  });

  const imageUrl = watch('imageUrl');
  const title = watch('title');
  const description = watch('description');
  const techStack = watch('techStack');

  const handleImageUpload = (url: string) => {
    console.log('🖼️ CreateProjectForm: Setting imageUrl to:', url);
    setValue('imageUrl', url, { shouldValidate: true });
  };

  const onSubmit = async (data: ProjectFormInput) => {
    setIsSubmitting(true);
    setSubmitError(null);

    console.log('📝 CreateProjectForm: Submitting project with data:', data);
    console.log('📝 CreateProjectForm: Image URL in data:', data.imageUrl);

    try {
      // Create FormData for server action
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('techStack', data.techStack);
      formData.append('imageUrl', data.imageUrl || '');
      formData.append('githubUrl', data.githubUrl || '');
      formData.append('demoUrl', data.demoUrl || '');
      formData.append('userId', user?.uid || '');

      console.log('📝 CreateProjectForm: FormData imageUrl:', formData.get('imageUrl'));

      // Call server action
      const result = await createProject(formData);
      
      if (result && result.error) {
        setSubmitError(result.error);
      }
      // If no error, the form will redirect automatically
      
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError('Failed to create project. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {submitError && (
          <Card className="glass-dark border-red-500/30 p-4 animate-bounce-in">
            <div className="flex items-center space-x-2 text-red-400">
              <AlertCircle className="h-5 w-5 animate-pulse" />
              <span className="font-medium">{submitError}</span>
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left Column - Project Details */}
          <div className="space-y-6">
            {/* Project Details Card */}
            <Card className="glass-dark border-violet-500/20 p-6 animate-fade-in-left animate-delay-300 card-animated">
              <h3 className="text-xl font-bold text-white mb-4 text-gradient-animated">📝 Project Details</h3>
              <div className="space-y-4">
                
                {/* Project Title */}
                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Project Title *
                  </label>
                  <Input
                    {...register('title')}
                    placeholder="Enter your project title..."
                    className="bg-black/30 border-violet-500/30 text-white placeholder:text-white/50 rounded-xl interactive-element"
                  />
                  {errors.title && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.title.message}</span>
                    </p>
                  )}
                </div>
                
                {/* Description */}
                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Description *
                  </label>
                  <textarea
                    {...register('description')}
                    placeholder="Describe your project, its features, and what makes it special..."
                    rows={4}
                    className="w-full bg-black/30 border border-violet-500/30 text-white placeholder:text-white/50 rounded-xl p-3 text-sm font-medium focus:border-violet-400/60 focus:bg-black/40 transition-all duration-300 interactive-element resize-none"
                  />
                  {errors.description && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.description.message}</span>
                    </p>
                  )}
                </div>

                {/* Tech Stack */}
                <div>
                  <label className="block text-white/80 font-medium mb-2">
                    Tech Stack *
                  </label>
                  <Input
                    {...register('techStack')}
                    placeholder="React, TypeScript, Node.js, MongoDB..."
                    className="bg-black/30 border-violet-500/30 text-white placeholder:text-white/50 rounded-xl interactive-element"
                  />
                  <p className="text-white/50 text-xs mt-2">Separate technologies with commas</p>
                  {errors.techStack && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.techStack.message}</span>
                    </p>
                  )}
                </div>
              </div>
            </Card>

            {/* Project Links Card */}
            <Card className="glass-dark border-violet-500/20 p-6 animate-fade-in-left animate-delay-400">
              <h3 className="text-xl font-bold text-white mb-4">🔗 Project Links</h3>
              <div className="space-y-4">
                
                {/* GitHub URL */}
                <div>
                  <label className="flex items-center space-x-2 text-white/80 font-medium mb-2">
                    <Github className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </label>
                  <Input
                    {...register('githubUrl')}
                    placeholder="https://github.com/username/project"
                    className="bg-black/30 border-violet-500/30 text-white placeholder:text-white/50 rounded-xl interactive-element"
                  />
                  {errors.githubUrl && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.githubUrl.message}</span>
                    </p>
                  )}
                </div>
                
                {/* Demo URL */}
                <div>
                  <label className="flex items-center space-x-2 text-white/80 font-medium mb-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </label>
                  <Input
                    {...register('demoUrl')}
                    placeholder="https://your-project-demo.com"
                    className="bg-black/30 border-violet-500/30 text-white placeholder:text-white/50 rounded-xl interactive-element"
                  />
                  {errors.demoUrl && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.demoUrl.message}</span>
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Image Upload & Submit */}
          <div className="space-y-6">
            
            {/* Image Upload */}
            <div className="animate-fade-in-right animate-delay-300">
              <ImageUpload 
                onUploadComplete={handleImageUpload}
                currentImage={imageUrl}
              />
              {errors.imageUrl && (
                <p className="text-red-400 text-sm mt-2 flex items-center space-x-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.imageUrl.message}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Card className="glass-dark border-violet-500/20 p-6 animate-fade-in-right animate-delay-500">
              <Button 
                type="submit"
                className="w-full btn-gradient text-white font-bold py-4 text-lg rounded-2xl interactive-element"
                disabled={!isValid || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Creating Project...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5 mr-2" />
                    Share Project with Community
                  </>
                )}
              </Button>
              <p className="text-white/60 text-sm mt-3 text-center">
                {isValid 
                  ? "Your project will be visible to everyone"
                  : "Please fill in all required fields"
                }
              </p>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
