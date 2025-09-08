// Firestore data models for DevFolio

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  handle: string;
  bio?: string;
  branch?: string; // Computer Science, IT, etc.
  year?: number; // Academic year
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  techStack: string[]; // Array of technology tags
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  likeCount: number;
  commentCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Like {
  id: string;
  userId: string;
  projectId: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  userId: string;
  projectId: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

// Firestore collection names
export const COLLECTIONS = {
  USERS: 'users',
  PROJECTS: 'projects',
  LIKES: 'likes',
  COMMENTS: 'comments',
} as const;

// Query types for Firestore
export interface ProjectQuery {
  limit?: number;
  orderBy?: 'createdAt' | 'likeCount' | 'commentCount';
  orderDirection?: 'asc' | 'desc';
  userId?: string;
  techStack?: string[];
}

export interface UserQuery {
  limit?: number;
  orderBy?: 'createdAt' | 'name';
  orderDirection?: 'asc' | 'desc';
  branch?: string;
  year?: number;
}
