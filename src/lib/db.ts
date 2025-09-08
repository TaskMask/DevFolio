import { prisma } from './prisma';

// User operations
export const userOperations = {
  // Create a new user
  async create(data: {
    name: string;
    email: string;
    image?: string;
    handle: string;
    bio?: string;
    branch?: string;
    year?: number;
  }) {
    return prisma.user.create({ data });
  },

  // Find user by email
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: {
        projects: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });
  },

  // Find user by handle
  async findByHandle(handle: string) {
    return prisma.user.findUnique({
      where: { handle },
      include: {
        projects: {
          orderBy: { createdAt: 'desc' },
          include: {
            _count: {
              select: { likes: true, comments: true },
            },
          },
        },
      },
    });
  },

  // Generate unique handle
  async generateUniqueHandle(baseName: string): Promise<string> {
    const baseHandle = baseName.toLowerCase().replace(/[^a-z0-9]/g, '');
    let handle = baseHandle;
    let counter = 1;

    while (await prisma.user.findUnique({ where: { handle } })) {
      handle = `${baseHandle}${counter}`;
      counter++;
    }

    return handle;
  },
};

// Project operations
export const projectOperations = {
  // Create a new project
  async create(data: {
    userId: string;
    title: string;
    description: string;
    techStack: string[];
    imageUrl?: string;
    githubUrl?: string;
    demoUrl?: string;
  }) {
    return prisma.project.create({
      data,
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });
  },

  // Get all projects for feed
  async getFeed(page = 1, limit = 12) {
    const skip = (page - 1) * limit;
    
    return prisma.project.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });
  },

  // Get project by ID
  async findById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        user: true,
        likes: {
          include: { user: true },
        },
        comments: {
          include: { user: true },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });
  },

  // Search projects
  async search(query: string, techStack?: string[]) {
    return prisma.project.findMany({
      where: {
        AND: [
          {
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
            ],
          },
          techStack && techStack.length > 0
            ? {
                techStack: {
                  hasEvery: techStack,
                },
              }
            : {},
        ],
      },
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  // Get trending projects (most liked in last 7 days)
  async getTrending(limit = 10) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return prisma.project.findMany({
      where: {
        createdAt: {
          gte: sevenDaysAgo,
        },
      },
      orderBy: { likeCount: 'desc' },
      take: limit,
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });
  },
};

// Like operations
export const likeOperations = {
  // Toggle like on a project
  async toggle(userId: string, projectId: string) {
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
      
      // Decrement like count
      await prisma.project.update({
        where: { id: projectId },
        data: { likeCount: { decrement: 1 } },
      });
      
      return false; // unliked
    } else {
      // Like
      await prisma.like.create({
        data: { userId, projectId },
      });
      
      // Increment like count
      await prisma.project.update({
        where: { id: projectId },
        data: { likeCount: { increment: 1 } },
      });
      
      return true; // liked
    }
  },

  // Check if user liked a project
  async hasLiked(userId: string, projectId: string) {
    const like = await prisma.like.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });
    
    return !!like;
  },
};

// Comment operations
export const commentOperations = {
  // Create a new comment
  async create(data: {
    userId: string;
    projectId: string;
    text: string;
  }) {
    const comment = await prisma.comment.create({
      data,
      include: {
        user: true,
      },
    });

    // Increment comment count
    await prisma.project.update({
      where: { id: data.projectId },
      data: { commentCount: { increment: 1 } },
    });

    return comment;
  },

  // Get comments for a project with pagination
  async getByProject(projectId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    return prisma.comment.findMany({
      where: { projectId },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: true,
      },
    });
  },

  // Delete a comment
  async delete(commentId: string, userId: string) {
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment || comment.userId !== userId) {
      throw new Error('Unauthorized or comment not found');
    }

    await prisma.comment.delete({
      where: { id: commentId },
    });

    // Decrement comment count
    await prisma.project.update({
      where: { id: comment.projectId },
      data: { commentCount: { decrement: 1 } },
    });

    return true;
  },
};

// Database health check
export async function checkDatabaseConnection() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  } finally {
    await prisma.$disconnect();
  }
}
