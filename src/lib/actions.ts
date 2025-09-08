'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { projectSchema, commentSchema, userProfileSchema } from './validations';
// Note: This file is deprecated and replaced by firebase-actions.ts
// Keeping for reference but not using NextAuth anymore
// Firebase operations are now in firebase-actions.ts

// Mock database for development (when real database is not available)
interface MockProject {
  id: string;
  userId: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  likeCount: number;
  commentCount: number;
  createdAt: Date;
}

interface MockComment {
  id: string;
  userId: string;
  projectId: string;
  text: string;
  createdAt: Date;
  user: { id: string; name: string; handle: string };
}

interface MockLike {
  id: string;
  userId: string;
  projectId: string;
  createdAt: Date;
}

interface MockUser {
  id: string;
  name: string;
  handle: string;
  email: string;
}

const mockDatabase = {
  projects: [] as MockProject[],
  users: [] as MockUser[],
  comments: [] as MockComment[],
  likes: [] as MockLike[],
};

// Check if database is available
function isDatabaseAvailable(): boolean {
  // For now, always use mock mode to prevent Prisma connection errors
  // This can be changed later when database is properly configured
  return false;
}

// Create a new project
export async function createProject(formData: FormData) {
  try {
    // Extract form data
    const rawData = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      techStack: formData.get('techStack') as string,
      imageUrl: formData.get('imageUrl') as string,
      githubUrl: formData.get('githubUrl') as string,
      demoUrl: formData.get('demoUrl') as string,
    };

    // Validate with zod
    const validatedData = projectSchema.parse(rawData);

    // Note: User authentication is now handled by Firebase
    // This function is deprecated - use firebase-actions.ts instead
    const userId = "temp-user-id"; // Placeholder

    const dbAvailable = isDatabaseAvailable();

    if (dbAvailable) {
      // Use real database
      const { prisma } = await import('./prisma');
      const project = await prisma.project.create({
        data: {
          userId,
          title: validatedData.title,
          description: validatedData.description,
          techStack: validatedData.techStack,
          imageUrl: validatedData.imageUrl || null,
          githubUrl: validatedData.githubUrl || null,
          demoUrl: validatedData.demoUrl || null,
        },
        include: {
          user: true,
          _count: {
            select: { likes: true, comments: true },
          },
        },
      });

      // Revalidate the feed page to show new project
      revalidatePath('/feed');
      
      // Redirect to the new project page
      redirect(`/project/${project.id}`);
    } else {
      // Use mock implementation for development
      const mockProject = {
        id: `mock-${Date.now()}`,
        userId,
        title: validatedData.title,
        description: validatedData.description,
        techStack: validatedData.techStack,
        imageUrl: validatedData.imageUrl || null,
        githubUrl: validatedData.githubUrl || null,
        demoUrl: validatedData.demoUrl || null,
        likeCount: 0,
        commentCount: 0,
        createdAt: new Date(),
      };

      mockDatabase.projects.push(mockProject);
      console.log('Mock project created:', mockProject);

      // Simulate success
      return {
        success: true,
        message: 'Project created successfully! (Mock mode - database not connected)',
        project: mockProject,
      };
    }
    
  } catch (error) {
    console.error('Error creating project:', error);
    
    if (error instanceof Error) {
      return {
        success: false,
        error: error.message,
      };
    }
    
    return {
      success: false,
      error: 'Failed to create project. Please try again.',
    };
  }
}

// Create a new comment
export async function createComment(formData: FormData) {
  try {
    // Extract form data
    const rawData = {
      text: formData.get('text') as string,
      projectId: formData.get('projectId') as string,
    };

    // Validate with zod
    const validatedData = commentSchema.parse(rawData);

    // TODO: Get user ID from session (will be implemented in Step 3)
    const userId = "temp-user-id"; // Placeholder

    const dbAvailable = isDatabaseAvailable();

    if (dbAvailable) {
      // Use real database
      const { prisma } = await import('./prisma');
      const comment = await prisma.comment.create({
        data: {
          userId,
          projectId: validatedData.projectId,
          text: validatedData.text,
        },
        include: {
          user: true,
        },
      });

      // Update project comment count
      await prisma.project.update({
        where: { id: validatedData.projectId },
        data: { commentCount: { increment: 1 } },
      });

      // Revalidate the project page
      revalidatePath(`/project/${validatedData.projectId}`);
      
      return {
        success: true,
        comment,
      };
    } else {
      // Mock implementation
      const mockComment = {
        id: `mock-comment-${Date.now()}`,
        userId,
        projectId: validatedData.projectId,
        text: validatedData.text,
        createdAt: new Date(),
        user: { id: userId, name: 'Mock User', handle: 'mockuser' },
      };

      mockDatabase.comments.push(mockComment);
      
      return {
        success: true,
        message: 'Comment added successfully! (Mock mode)',
        comment: mockComment,
      };
    }
    
  } catch (error) {
    console.error('Error creating comment:', error);
    
    if (error instanceof Error) {
      return {
        success: false,
        error: error.message,
      };
    }
    
    return {
      success: false,
      error: 'Failed to add comment. Please try again.',
    };
  }
}

// Toggle like on a project
export async function toggleLike(projectId: string) {
  try {
    // TODO: Get user ID from session (will be implemented in Step 3)
    const userId = "temp-user-id"; // Placeholder

    const dbAvailable = isDatabaseAvailable();

    if (dbAvailable) {
      // Use real database
      const { prisma } = await import('./prisma');
      const existingLike = await prisma.like.findUnique({
        where: {
          userId_projectId: {
            userId,
            projectId,
          },
        },
      });

      if (existingLike) {
        // Remove like
        await prisma.like.delete({
          where: { id: existingLike.id },
        });
        
        // Decrement like count
        await prisma.project.update({
          where: { id: projectId },
          data: { likeCount: { decrement: 1 } },
        });
        
        return { success: true, liked: false };
      } else {
        // Add like
        await prisma.like.create({
          data: { userId, projectId },
        });
        
        // Increment like count
        await prisma.project.update({
          where: { id: projectId },
          data: { likeCount: { increment: 1 } },
        });
        
        return { success: true, liked: true };
      }
    } else {
      // Mock implementation
      const existingLikeIndex = mockDatabase.likes.findIndex(
        like => like.userId === userId && like.projectId === projectId
      );

      if (existingLikeIndex !== -1) {
        // Remove like
        mockDatabase.likes.splice(existingLikeIndex, 1);
        return { success: true, liked: false, message: 'Like removed (Mock mode)' };
      } else {
        // Add like
        mockDatabase.likes.push({
          id: `mock-like-${Date.now()}`,
          userId,
          projectId,
          createdAt: new Date(),
        });
        return { success: true, liked: true, message: 'Project liked (Mock mode)' };
      }
    }
    
  } catch (error) {
    console.error('Error toggling like:', error);
    
    return {
      success: false,
      error: 'Failed to update like. Please try again.',
    };
  }
}

// Update user profile
export async function updateUserProfile(formData: FormData) {
  try {
    // Extract form data
    const rawData = {
      name: formData.get('name') as string,
      handle: formData.get('handle') as string,
      bio: formData.get('bio') as string,
      branch: formData.get('branch') as string,
      year: parseInt(formData.get('year') as string) || undefined,
      image: formData.get('image') as string,
    };

    // Validate with zod
    const validatedData = userProfileSchema.parse(rawData);

    // TODO: Get user ID from session (will be implemented in Step 3)
    const userId = "temp-user-id"; // Placeholder

    const dbAvailable = isDatabaseAvailable();

    if (dbAvailable) {
      // Use real database
      const { prisma } = await import('./prisma');
      const user = await prisma.user.update({
        where: { id: userId },
        data: validatedData,
      });

      // Revalidate user profile page
      revalidatePath(`/u/${user.handle}`);
      
      return {
        success: true,
        user,
      };
    } else {
      // Mock implementation
      const mockUser = {
        id: userId,
        ...validatedData,
  email: 'mock@example.com',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Update or add to mock database
      const existingUserIndex = mockDatabase.users.findIndex(u => u.id === userId);
      if (existingUserIndex !== -1) {
        mockDatabase.users[existingUserIndex] = { ...mockDatabase.users[existingUserIndex], ...mockUser };
      } else {
        mockDatabase.users.push(mockUser);
      }

      return {
        success: true,
        message: 'Profile updated successfully! (Mock mode)',
        user: mockUser,
      };
    }
    
  } catch (error) {
    console.error('Error updating profile:', error);
    
    if (error instanceof Error) {
      return {
        success: false,
        error: error.message,
      };
    }
    
    return {
      success: false,
      error: 'Failed to update profile. Please try again.',
    };
  }
}
