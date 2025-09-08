'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { projectSchema, commentSchema, userProfileSchema } from './validations';
import { projectOperations, commentOperations, likeOperations, userOperations } from './firestore-operations';

// Create a new project
export async function createProject(formData: FormData) {
  // Extract form data
  const rawData = {
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    techStack: formData.get('techStack') as string,
    imageUrl: formData.get('imageUrl') as string,
    githubUrl: formData.get('githubUrl') as string,
    demoUrl: formData.get('demoUrl') as string,
  };

  console.log('🔥 firebase-actions: createProject called with rawData:', rawData);
  console.log('🔥 firebase-actions: imageUrl in rawData:', rawData.imageUrl);

  // Get user ID from form data (passed from client)
  const userId = formData.get('userId') as string;
  console.log('🔍 createProject: Received userId:', userId);
  if (!userId) {
    console.log('❌ createProject: No userId provided');
    return { error: 'You must be logged in to create a project' };
  }

  try {
    // Validate with zod
    const validatedData = projectSchema.parse(rawData);

    // Use Firebase Firestore - only include non-empty optional fields
    const projectData: Record<string, unknown> = {
      userId,
      title: validatedData.title,
      description: validatedData.description,
      techStack: validatedData.techStack,
    };

    // Only add optional fields if they have values
    if (validatedData.imageUrl && validatedData.imageUrl.trim()) {
      console.log('🔥 firebase-actions: Adding imageUrl to projectData:', validatedData.imageUrl);
      projectData.imageUrl = validatedData.imageUrl;
    } else {
      console.log('🔥 firebase-actions: No valid imageUrl, skipping. Value was:', validatedData.imageUrl);
    }
    if (validatedData.githubUrl && validatedData.githubUrl.trim()) {
      projectData.githubUrl = validatedData.githubUrl;
    }
    if (validatedData.demoUrl && validatedData.demoUrl.trim()) {
      projectData.demoUrl = validatedData.demoUrl;
    }

    const projectId = await projectOperations.createProject(projectData);

    console.log('✅ Project created successfully with ID:', projectId);
    revalidatePath('/feed');
    revalidatePath('/explore');
    
    // Redirect to feed to show the new project
    redirect(`/feed?newProject=${projectId}&refresh=${Date.now()}`);
  } catch (error) {
    // Check if this is a Next.js redirect error
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
      // Re-throw redirect errors so they work properly
      throw error;
    }
    
    console.error('❌ Error creating project:', error);
    return { error: 'Failed to create project. Please try again.' };
  }
}

// Create a new comment
export async function createComment(formData: FormData) {
  try {
    const rawData = {
      projectId: formData.get('projectId') as string,
      text: formData.get('text') as string,
    };

    const validatedData = commentSchema.parse(rawData);

    const userId = formData.get('userId') as string;
    if (!userId) {
      return { error: 'You must be logged in to comment' };
    }

    const commentId = await commentOperations.createComment({
      userId,
      projectId: validatedData.projectId,
      text: validatedData.text,
    });

    // Increment comment count
    await projectOperations.incrementCommentCount(validatedData.projectId);

    console.log('✅ Comment created successfully with ID:', commentId);
    revalidatePath(`/project/${validatedData.projectId}`);
    return { success: true, commentId };
  } catch (error) {
    console.error('❌ Error creating comment:', error);
    return { error: 'Failed to create comment. Please try again.' };
  }
}

// Toggle like on a project
export async function toggleLike(projectId: string, userId: string) {
  try {
    if (!userId) {
      return { error: 'You must be logged in to like projects' };
    }

    const existingLike = await likeOperations.getUserLike(userId, projectId);

    if (existingLike) {
      // Unlike
      const likeId = (existingLike as { id: string }).id || 'mock-like-id';
      await likeOperations.deleteLike(likeId);
      await projectOperations.decrementLikeCount(projectId);
      console.log('✅ Project unliked');
    } else {
      // Like
      await likeOperations.createLike({ userId, projectId });
      await projectOperations.incrementLikeCount(projectId);
      console.log('✅ Project liked');
    }

    revalidatePath(`/project/${projectId}`);
    revalidatePath('/feed');
    revalidatePath('/explore');
    return { success: true };
  } catch (error) {
    console.error('❌ Error toggling like:', error);
    return { error: 'Failed to toggle like. Please try again.' };
  }
}

// Update user profile
export async function updateUserProfile(formData: FormData) {
  try {
    const rawData = {
      handle: formData.get('handle') as string,
      bio: formData.get('bio') as string,
      branch: formData.get('branch') as string,
      year: formData.get('year') ? parseInt(formData.get('year') as string) : undefined,
    };

    const validatedData = userProfileSchema.parse(rawData);

    const userId = formData.get('userId') as string;
    if (!userId) {
      return { error: 'You must be logged in to update your profile' };
    }

    await userOperations.updateUser(userId, validatedData);

    console.log('✅ User profile updated successfully');
    revalidatePath(`/u/${validatedData.handle}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Error updating user profile:', error);
    return { error: 'Failed to update profile. Please try again.' };
  }
}
