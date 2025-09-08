import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  userOperations, 
  projectOperations, 
  likeOperations, 
  commentOperations 
} from '@/lib/firestore-operations';
import { type User, type Project, type Comment, type ProjectQuery, type UserQuery } from '@/lib/firestore-types';

// Query keys for React Query
export const queryKeys = {
  users: ['users'] as const,
  user: (id: string) => ['users', id] as const,
  userByHandle: (handle: string) => ['users', 'handle', handle] as const,
  projects: (query?: ProjectQuery) => ['projects', query] as const,
  project: (id: string) => ['projects', id] as const,
  likes: (projectId: string) => ['likes', projectId] as const,
  userLike: (userId: string, projectId: string) => ['likes', userId, projectId] as const,
  comments: (projectId: string) => ['comments', projectId] as const,
};

// User hooks
export function useUser(userId: string) {
  return useQuery({
    queryKey: queryKeys.user(userId),
    queryFn: () => userOperations.getUser(userId),
    enabled: !!userId,
  });
}

export function useUserByHandle(handle: string) {
  return useQuery({
    queryKey: queryKeys.userByHandle(handle),
    queryFn: () => userOperations.getUserByHandle(handle),
    enabled: !!handle,
  });
}

export function useUsers(queryOptions: UserQuery = {}) {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: () => userOperations.getUsers(queryOptions),
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, userData }: { userId: string; userData: Partial<Omit<User, 'id' | 'createdAt'>> }) =>
      userOperations.updateUser(userId, userData),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user(userId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });
}

// Project hooks
export function useProjects(queryOptions: ProjectQuery = {}) {
  return useQuery({
    queryKey: queryKeys.projects(queryOptions),
    queryFn: () => projectOperations.getProjects(queryOptions),
  });
}

export function useProject(projectId: string) {
  return useQuery({
    queryKey: queryKeys.project(projectId),
    queryFn: () => projectOperations.getProject(projectId),
    enabled: !!projectId,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'likeCount' | 'commentCount'>) =>
      projectOperations.createProject(projectData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ projectId, projectData }: { projectId: string; projectData: Partial<Omit<Project, 'id' | 'createdAt'>> }) =>
      projectOperations.updateProject(projectId, projectData),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (projectId: string) => projectOperations.deleteProject(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() });
    },
  });
}

// Like hooks
export function useProjectLikes(projectId: string) {
  return useQuery({
    queryKey: queryKeys.likes(projectId),
    queryFn: () => likeOperations.getProjectLikes(projectId),
    enabled: !!projectId,
  });
}

export function useUserLike(userId: string, projectId: string) {
  return useQuery({
    queryKey: queryKeys.userLike(userId, projectId),
    queryFn: () => likeOperations.getUserLike(userId, projectId),
    enabled: !!userId && !!projectId,
  });
}

export function useToggleLike() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ userId, projectId }: { userId: string; projectId: string }) => {
      const existingLike = await likeOperations.getUserLike(userId, projectId);
      
      if (existingLike) {
        // Unlike
        const likeId = (existingLike as { id: string }).id || 'mock-like-id';
        await likeOperations.deleteLike(likeId);
        await projectOperations.decrementLikeCount(projectId);
        return { action: 'unliked' as const, likeId };
      } else {
        // Like
        const likeId = await likeOperations.createLike({ userId, projectId });
        await projectOperations.incrementLikeCount(projectId);
        return { action: 'liked' as const, likeId };
      }
    },
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.likes(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() });
    },
  });
}

// Comment hooks
export function useProjectComments(projectId: string, limitCount: number = 20) {
  return useQuery({
    queryKey: queryKeys.comments(projectId),
    queryFn: () => commentOperations.getComments(projectId, { limit: limitCount }),
    enabled: !!projectId,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (commentData: Omit<Comment, 'id' | 'createdAt' | 'updatedAt'>) =>
      commentOperations.createComment(commentData),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.comments(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() });
    },
  });
}

export function useUpdateComment() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ commentId, commentData }: { commentId: string; commentData: Partial<Omit<Comment, 'id' | 'createdAt'>> }) =>
      commentOperations.updateComment(commentId, commentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (commentId: string) => commentOperations.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });
}
