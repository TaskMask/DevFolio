// Mock Firebase operations for development when Firebase is not configured
import { UserQuery, ProjectQuery } from './firestore-types';

// Simple in-memory database that works across server and client
class MockDatabase {
  private static instance: MockDatabase;
  private projects: Record<string, unknown>[] = [];
  private comments: Record<string, Record<string, unknown>[]> = {};
  private likes: Record<string, Record<string, unknown>[]> = {};

  private constructor() {
    // Initialize with default projects
    this.projects = this.generateRandomProjects();
  }

  private generateRandomProjects(): Record<string, unknown>[] {
    const projectTitles = [
      'E-Commerce Platform', 'Task Management App', 'Weather Dashboard', 'Social Media Clone',
      'Expense Tracker', 'Portfolio Website', 'Chat Application', 'Todo List App',
      'Music Player', 'Recipe Finder', 'Fitness Tracker', 'Blog Platform',
      'Online Marketplace', 'Video Streaming App', 'Photo Gallery', 'News Aggregator',
      'Learning Management System', 'Project Management Tool', 'Calendar App', 'Notes App'
    ];

    const descriptions = [
      'A full-stack application built with modern web technologies',
      'A responsive and user-friendly application with real-time features',
      'An intuitive platform designed for seamless user experience',
      'A feature-rich application with comprehensive functionality',
      'A sleek and modern app with beautiful UI design',
      'A powerful tool built with cutting-edge technologies',
      'An innovative solution for everyday problems',
      'A robust application with scalable architecture'
    ];

    const techStacks = [
      ['React', 'Node.js', 'MongoDB', 'Express'],
      ['Vue.js', 'Firebase', 'TypeScript', 'Tailwind'],
      ['Next.js', 'PostgreSQL', 'Prisma', 'Vercel'],
      ['Angular', 'NestJS', 'GraphQL', 'Redis'],
      ['Svelte', 'Supabase', 'JavaScript', 'CSS3'],
      ['React Native', 'Expo', 'Node.js', 'MySQL'],
      ['Flutter', 'Dart', 'Firebase', 'Provider'],
      ['Python', 'Django', 'SQLite', 'Bootstrap']
    ];

    const imageUrls = [
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    ];

    return Array.from({ length: 15 }, (_, index) => ({
      id: `mock-project-${index + 1}`,
      userId: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
      title: projectTitles[index % projectTitles.length],
      description: descriptions[index % descriptions.length],
      techStack: techStacks[index % techStacks.length],
      imageUrl: imageUrls[index % imageUrls.length],
      githubUrl: `https://github.com/example/${projectTitles[index % projectTitles.length].toLowerCase().replace(/\s+/g, '-')}`,
      demoUrl: `https://${projectTitles[index % projectTitles.length].toLowerCase().replace(/\s+/g, '-')}-demo.vercel.app`,
      likeCount: Math.floor(Math.random() * 50) + 5,
      commentCount: Math.floor(Math.random() * 10) + 1,
      createdAt: new Date(Date.now() - (index * 86400000) - Math.floor(Math.random() * 86400000)),
      updatedAt: new Date()
    }));
  }

  public static getInstance(): MockDatabase {
    if (!MockDatabase.instance) {
      MockDatabase.instance = new MockDatabase();
      // Only log in development and when Firebase is not configured
      if (process.env.NODE_ENV === 'development' && !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
        console.log('🔧 Mock Firebase initialized with 15 projects');
      }
    }
    return MockDatabase.instance;
  }

  public getProjects(): Record<string, unknown>[] {
    // On client-side, try to load from localStorage first
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('mockProjects');
        if (stored) {
          const parsedProjects = JSON.parse(stored);
          if (Array.isArray(parsedProjects) && parsedProjects.length > 0) {
            this.projects = parsedProjects;
            return [...this.projects];
          }
        }
      } catch (error) {
        console.error('❌ Mock: Failed to load projects from localStorage:', error);
      }
    }
    return [...this.projects];
  }

  public setProjects(projects: Record<string, unknown>[]): void {
    this.projects = [...projects];
    
    // Persist to localStorage on client-side
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('mockProjects', JSON.stringify(this.projects));
      } catch (error) {
        console.error('❌ Mock: Failed to save projects to localStorage:', error);
      }
    }
  }

  public addProject(project: Record<string, unknown>): Record<string, unknown> {
    const newProject = {
      ...project,
      id: `mock-project-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      likeCount: 0,
      commentCount: 0
    };
    
    this.projects.unshift(newProject);
    this.setProjects(this.projects);
    return newProject;
  }

  public updateProject(id: string, updates: Record<string, unknown>): Record<string, unknown> | null {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return null;

    this.projects[index] = {
      ...this.projects[index],
      ...updates,
      updatedAt: new Date()
    };
    
    this.setProjects(this.projects);
    return this.projects[index];
  }

  public deleteProject(id: string): boolean {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return false;

    this.projects.splice(index, 1);
    delete this.comments[id];
    delete this.likes[id];
    this.setProjects(this.projects);
    return true;
  }

  public getProject(id: string): Record<string, unknown> | null {
    return this.projects.find(p => p.id === id) || null;
  }

  public getProjectsByUser(userId: string): Record<string, unknown>[] {
    return this.projects.filter(p => p.userId === userId);
  }

  public searchProjects(query: string): Record<string, unknown>[] {
    const searchTerm = query.toLowerCase();
    return this.projects.filter(p => 
      (p.title as string)?.toLowerCase().includes(searchTerm) ||
      (p.description as string)?.toLowerCase().includes(searchTerm) ||
      (p.techStack as string[])?.some(tech => tech.toLowerCase().includes(searchTerm))
    );
  }

  // Comment operations
  public getComments(projectId: string): Record<string, unknown>[] {
    return this.comments[projectId] || [];
  }

  public addComment(projectId: string, comment: Record<string, unknown>): Record<string, unknown> {
    if (!this.comments[projectId]) {
      this.comments[projectId] = [];
    }

    const newComment = {
      ...comment,
      id: `comment-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.comments[projectId].push(newComment);

    // Update comment count
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      project.commentCount = (project.commentCount as number) + 1;
      this.setProjects(this.projects);
    }

    return newComment;
  }

  public deleteComment(projectId: string, commentId: string): boolean {
    if (!this.comments[projectId]) return false;

    const index = this.comments[projectId].findIndex(c => c.id === commentId);
    if (index === -1) return false;

    this.comments[projectId].splice(index, 1);

    // Update comment count
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      project.commentCount = Math.max(0, (project.commentCount as number) - 1);
      this.setProjects(this.projects);
    }

    return true;
  }

  // Like operations
  public getLikes(projectId: string): Record<string, unknown>[] {
    return this.likes[projectId] || [];
  }

  public addLike(projectId: string, userId: string): boolean {
    if (!this.likes[projectId]) {
      this.likes[projectId] = [];
    }

    // Check if already liked
    if (this.likes[projectId].some(like => like.userId === userId)) {
      return false;
    }

    this.likes[projectId].push({
      id: `like-${Date.now()}`,
      userId,
      createdAt: new Date()
    });

    // Update like count
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      project.likeCount = (project.likeCount as number) + 1;
      this.setProjects(this.projects);
    }

    return true;
  }

  public removeLike(projectId: string, userId: string): boolean {
    if (!this.likes[projectId]) return false;

    const index = this.likes[projectId].findIndex(like => like.userId === userId);
    if (index === -1) return false;

    this.likes[projectId].splice(index, 1);

    // Update like count
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      project.likeCount = Math.max(0, (project.likeCount as number) - 1);
      this.setProjects(this.projects);
    }

    return true;
  }

  public isLikedByUser(projectId: string, userId: string): boolean {
    return this.likes[projectId]?.some(like => like.userId === userId) || false;
  }

  // Random project generation for feed
  public generateNewRandomProjects(count: number = 5): Record<string, unknown>[] {
    const newProjects = [];
    
    const projectTitles = [
      'AI-Powered Analytics Dashboard', 'Real-time Collaboration Tool', 'Smart Home IoT Platform',
      'Blockchain Voting System', 'Virtual Reality Training App', 'Machine Learning Image Classifier',
      'Progressive Web App Framework', 'Microservices API Gateway', 'Cloud Storage Manager',
      'Cryptocurrency Trading Bot', 'Video Conferencing Platform', 'Social Network for Developers',
      'E-learning Management System', 'Digital Wallet Application', 'Augmented Reality Shopping App'
    ];

    const descriptions = [
      'Cutting-edge technology solution with advanced features',
      'Innovative platform designed for modern workflows',
      'Next-generation application with seamless integration',
      'Revolutionary tool that transforms user experience',
      'State-of-the-art system with intelligent automation',
      'Future-ready solution with scalable architecture',
      'Advanced platform with real-time capabilities',
      'Smart application with AI-driven insights'
    ];

    const techStacks = [
      ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      ['Vue.js', 'Python', 'Django', 'Redis'],
      ['Angular', 'C#', '.NET Core', 'SQL Server'],
      ['Svelte', 'Rust', 'Actix', 'MongoDB'],
      ['Next.js', 'Go', 'Gin', 'CockroachDB'],
      ['Nuxt.js', 'Java', 'Spring Boot', 'Elasticsearch'],
      ['React Native', 'Kotlin', 'Android', 'Room'],
      ['Flutter', 'Swift', 'iOS', 'Core Data']
    ];

    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * projectTitles.length);
      const project = {
        id: `generated-project-${Date.now()}-${i}`,
        userId: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
        title: projectTitles[randomIndex],
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        techStack: techStacks[Math.floor(Math.random() * techStacks.length)],
        imageUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=800&h=600&fit=crop`,
        githubUrl: `https://github.com/example/${projectTitles[randomIndex].toLowerCase().replace(/\s+/g, '-')}`,
        demoUrl: `https://${projectTitles[randomIndex].toLowerCase().replace(/\s+/g, '-')}-demo.vercel.app`,
        likeCount: Math.floor(Math.random() * 100) + 10,
        commentCount: Math.floor(Math.random() * 20) + 2,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      newProjects.push(project);
    }

    // Add to existing projects
    this.projects = [...newProjects, ...this.projects];
    this.setProjects(this.projects);
    
    return newProjects;
  }

  public incrementCount(projectId: string, field: 'likeCount' | 'commentCount'): void {
    const projectIndex = this.projects.findIndex(p => p.id === projectId);
    if (projectIndex !== -1) {
      const currentCount = this.projects[projectIndex][field] as number || 0;
      this.projects[projectIndex] = {
        ...this.projects[projectIndex],
        [field]: currentCount + 1
      };
      this.setProjects(this.projects);
    }
  }

  public decrementCount(projectId: string, field: 'likeCount' | 'commentCount'): void {
    const projectIndex = this.projects.findIndex(p => p.id === projectId);
    if (projectIndex !== -1) {
      const currentCount = this.projects[projectIndex][field] as number || 0;
      this.projects[projectIndex] = {
        ...this.projects[projectIndex],
        [field]: Math.max(0, currentCount - 1)
      };
      this.setProjects(this.projects);
    }
  }
}

// User operations (simplified for mock)
const mockUsers: Record<string, unknown>[] = [
  {
    id: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
    name: 'Demo User',
    displayName: 'Demo User',
    email: 'demo@example.com',
    handle: 'demouser',
    bio: 'Full-stack developer passionate about creating amazing user experiences',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  }
];

// Mock Firebase operations
export const projectOperations = {
  async getProjects(query?: ProjectQuery): Promise<Record<string, unknown>[] | null> {
    try {
      const db = MockDatabase.getInstance();
      let projects = db.getProjects();

      if (query?.userId) {
        projects = db.getProjectsByUser(query.userId);
      }

      if (query?.limit) {
        projects = projects.slice(0, query.limit);
      }

      return projects;
    } catch (error) {
      console.error('Mock: Error getting projects:', error);
      return null;
    }
  },

  async getProject(id: string): Promise<Record<string, unknown> | null> {
    try {
      const db = MockDatabase.getInstance();
      return db.getProject(id);
    } catch (error) {
      console.error('Mock: Error getting project:', error);
      return null;
    }
  },

  async createProject(data: Record<string, unknown>): Promise<string> {
    try {
      const db = MockDatabase.getInstance();
      const project = db.addProject(data);
      return project ? (project.id as string) : '';
    } catch (error) {
      console.error('Mock: Error creating project:', error);
      return '';
    }
  },

  async updateProject(id: string, data: Record<string, unknown>): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.updateProject(id, data);
    } catch (error) {
      console.error('Mock: Error updating project:', error);
    }
  },

  async deleteProject(id: string): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.deleteProject(id);
    } catch (error) {
      console.error('Mock: Error deleting project:', error);
    }
  },

  async incrementLikeCount(projectId: string): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.incrementCount(projectId, 'likeCount');
    } catch (error) {
      console.error('Mock: Error incrementing like count:', error);
    }
  },

  async decrementLikeCount(projectId: string): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.decrementCount(projectId, 'likeCount');
    } catch (error) {
      console.error('Mock: Error decrementing like count:', error);
    }
  },

  async incrementCommentCount(projectId: string): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.incrementCount(projectId, 'commentCount');
    } catch (error) {
      console.error('Mock: Error incrementing comment count:', error);
    }
  },

  async decrementCommentCount(projectId: string): Promise<void> {
    try {
      const db = MockDatabase.getInstance();
      db.decrementCount(projectId, 'commentCount');
    } catch (error) {
      console.error('Mock: Error decrementing comment count:', error);
    }
  },

  async generateRandomProjects(count?: number): Promise<Record<string, unknown>[] | null> {
    try {
      const db = MockDatabase.getInstance();
      return db.generateNewRandomProjects(count || 5);
    } catch (error) {
      console.error('Mock: Error generating random projects:', error);
      return null;
    }
  }
};

export const userOperations = {
  async getUser(id: string): Promise<Record<string, unknown> | null> {
    try {
      return mockUsers.find(user => user.id === id) || null;
    } catch (error) {
      console.error('Mock: Error getting user:', error);
      return null;
    }
  },

  async getUserByHandle(handle: string): Promise<Record<string, unknown> | null> {
    try {
      return mockUsers.find(user => user.handle === handle) || null;
    } catch (error) {
      console.error('Mock: Error getting user by handle:', error);
      return null;
    }
  },

  async getUsers(query?: UserQuery): Promise<Record<string, unknown>[] | null> {
    try {
      let users = [...mockUsers];

      if (query?.limit) {
        users = users.slice(0, query.limit);
      }

      return users;
    } catch (error) {
      console.error('Mock: Error getting users:', error);
      return null;
    }
  },

  async createUser(data: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    try {
      const newUser = {
        ...data,
        id: `user-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      mockUsers.push(newUser);
      return newUser;
    } catch (error) {
      console.error('Mock: Error creating user:', error);
      return null;
    }
  },

  async updateUser(id: string, data: Record<string, unknown>): Promise<void> {
    try {
      const index = mockUsers.findIndex(user => user.id === id);
      if (index === -1) return;

      mockUsers[index] = {
        ...mockUsers[index],
        ...data,
        updatedAt: new Date()
      };
    } catch (error) {
      console.error('Mock: Error updating user:', error);
    }
  }
};

export const commentOperations = {
  async getComments(projectId: string, queryOptions: Record<string, unknown> = {}): Promise<Record<string, unknown>[]> {
    try {
      const db = MockDatabase.getInstance();
      const comments = db.getComments(projectId) || [];
      
      // Apply limit if specified
      if (queryOptions.limit) {
        return comments.slice(0, queryOptions.limit as number);
      }
      
      return comments;
    } catch (error) {
      console.error('Mock: Error getting comments:', error);
      return [];
    }
  },

  async addComment(projectId: string, data: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    try {
      const db = MockDatabase.getInstance();
      return db.addComment(projectId, data);
    } catch (error) {
      console.error('Mock: Error adding comment:', error);
      return null;
    }
  },

  async createComment(commentData: Record<string, unknown>): Promise<string> {
    try {
      const db = MockDatabase.getInstance();
      const { projectId, ...data } = commentData as { projectId: string; [key: string]: unknown };
      const comment = db.addComment(projectId, data);
      return comment ? `comment-${Date.now()}` : '';
    } catch (error) {
      console.error('Mock: Error creating comment:', error);
      return '';
    }
  },

  async updateComment(commentId: string, commentData: Record<string, unknown>): Promise<void> {
    try {
      // Mock implementation - in real scenario we'd update by commentId
      console.log('Mock: Updating comment with ID:', commentId, commentData);
    } catch (error) {
      console.error('Mock: Error updating comment:', error);
    }
  },

  async deleteComment(commentId: string): Promise<void> {
    try {
      // Mock implementation - in real scenario we'd delete by commentId only
      console.log('Mock: Deleting comment with ID:', commentId);
    } catch (error) {
      console.error('Mock: Error deleting comment:', error);
    }
  }
};

export const likeOperations = {
  async getLikes(projectId: string): Promise<Record<string, unknown>[] | null> {
    try {
      const db = MockDatabase.getInstance();
      return db.getLikes(projectId);
    } catch (error) {
      console.error('Mock: Error getting likes:', error);
      return null;
    }
  },

  async getProjectLikes(projectId: string): Promise<Record<string, unknown>[]> {
    try {
      const db = MockDatabase.getInstance();
      return db.getLikes(projectId) || [];
    } catch (error) {
      console.error('Mock: Error getting project likes:', error);
      return [];
    }
  },

  async addLike(projectId: string, userId: string): Promise<boolean> {
    try {
      const db = MockDatabase.getInstance();
      return db.addLike(projectId, userId);
    } catch (error) {
      console.error('Mock: Error adding like:', error);
      return false;
    }
  },

  async createLike(likeData: Record<string, unknown>): Promise<string> {
    try {
      const db = MockDatabase.getInstance();
      const { projectId, userId } = likeData as { projectId: string; userId: string };
      const success = db.addLike(projectId, userId);
      return success ? `like-${Date.now()}` : '';
    } catch (error) {
      console.error('Mock: Error creating like:', error);
      return '';
    }
  },

  async removeLike(projectId: string, userId: string): Promise<boolean> {
    try {
      const db = MockDatabase.getInstance();
      return db.removeLike(projectId, userId);
    } catch (error) {
      console.error('Mock: Error removing like:', error);
      return false;
    }
  },

  async deleteLike(likeId: string): Promise<void> {
    try {
      // Mock implementation - in real scenario we'd need to find by likeId
      console.log('Mock: Deleting like with ID:', likeId);
    } catch (error) {
      console.error('Mock: Error deleting like:', error);
    }
  },

  async getUserLike(userId: string, projectId: string): Promise<Record<string, unknown> | null> {
    try {
      const db = MockDatabase.getInstance();
      const isLiked = db.isLikedByUser(projectId, userId);
      if (isLiked) {
        return {
          id: `like-${userId}-${projectId}`,
          userId,
          projectId,
          createdAt: new Date()
        };
      }
      return null;
    } catch (error) {
      console.error('Mock: Error getting user like:', error);
      return null;
    }
  },

  async isLikedByUser(projectId: string, userId: string): Promise<boolean> {
    try {
      const db = MockDatabase.getInstance();
      return db.isLikedByUser(projectId, userId);
    } catch (error) {
      console.error('Mock: Error checking like status:', error);
      return false;
    }
  }
};

export default MockDatabase;
