import { z } from "zod";

// Project form input validation (before transformation)
export const projectFormSchema = z.object({
  title: z
    .string()
    .min(3, "Project title must be at least 3 characters")
    .max(100, "Project title must be less than 100 characters")
    .trim(),
  
  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description must be less than 1000 characters")
    .trim(),
  
  techStack: z
    .string()
    .min(1, "At least one technology is required")
    .refine(
      (str) => {
        const techs = str.split(",").map(tech => tech.trim()).filter(tech => tech.length > 0);
        return techs.length > 0 && techs.length <= 20;
      },
      "Please provide 1-20 technologies, separated by commas"
    ),
  
  imageUrl: z
    .string()
    .optional()
    .refine((url) => !url || z.string().url().safeParse(url).success, "Please provide a valid image URL"),
  
  githubUrl: z
    .string()
    .optional()
    .refine((url) => !url || (z.string().url().safeParse(url).success && url.includes('github.com')), "Please provide a valid GitHub URL"),
  
  demoUrl: z
    .string()
    .optional()
    .refine((url) => !url || z.string().url().safeParse(url).success, "Please provide a valid demo URL"),
});

// Project validation schema (for database)
export const projectSchema = z.object({
  title: z
    .string()
    .min(3, "Project title must be at least 3 characters")
    .max(100, "Project title must be less than 100 characters")
    .trim(),
  
  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description must be less than 1000 characters")
    .trim(),
  
  techStack: z
    .string()
    .min(1, "At least one technology is required")
    .transform((str) => 
      str.split(",")
         .map(tech => tech.trim())
         .filter(tech => tech.length > 0)
    )
    .refine(
      (techs) => techs.length > 0 && techs.length <= 20,
      "Please provide 1-20 technologies"
    ),
  
  imageUrl: z
    .string()
    .url("Please provide a valid image URL")
    .optional()
    .or(z.literal("")),
  
  githubUrl: z
    .string()
    .url("Please provide a valid GitHub URL")
    .regex(/github\.com/, "URL must be a GitHub repository")
    .optional()
    .or(z.literal("")),
  
  demoUrl: z
    .string()
    .url("Please provide a valid demo URL")
    .optional()
    .or(z.literal("")),
});

// Form input type (before transformation)
export type ProjectFormInput = {
  title: string;
  description: string;
  techStack: string; // String input that gets transformed to array
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
};

// Final validated type (after transformation)
export type ProjectFormData = z.infer<typeof projectSchema>;

// Comment validation schema
export const commentSchema = z.object({
  text: z
    .string()
    .min(1, "Comment cannot be empty")
    .max(500, "Comment must be less than 500 characters")
    .trim(),
  
  projectId: z
    .string()
    .min(1, "Project ID is required")
    .regex(/^[a-zA-Z0-9_-]+$/, "Invalid project ID format"),
});

export type CommentFormData = z.infer<typeof commentSchema>;

// User profile validation schema
export const userProfileSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .trim(),
  
  handle: z
    .string()
    .min(3, "Handle must be at least 3 characters")
    .max(20, "Handle must be less than 20 characters")
    .regex(/^[a-z0-9_]+$/, "Handle can only contain lowercase letters, numbers, and underscores")
    .trim(),
  
  bio: z
    .string()
    .max(200, "Bio must be less than 200 characters")
    .optional()
    .or(z.literal("")),
  
  branch: z
    .enum(["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Other"])
    .optional(),
  
  year: z
    .number()
    .int()
    .min(1, "Year must be between 1-4")
    .max(4, "Year must be between 1-4")
    .optional(),
  
  image: z
    .string()
    .url("Please provide a valid image URL")
    .optional()
    .or(z.literal("")),
});

export type UserProfileFormData = z.infer<typeof userProfileSchema>;

// Search validation schema
export const searchSchema = z.object({
  query: z
    .string()
    .min(1, "Search query is required")
    .max(100, "Search query must be less than 100 characters")
    .trim(),
  
  techStack: z
    .array(z.string())
    .optional(),
  
  sortBy: z
    .enum(["recent", "popular", "trending"])
    .default("recent"),
});

export type SearchFormData = z.infer<typeof searchSchema>;

// Validation utilities
export const validationUtils = {
  // Check if URL is valid
  isValidUrl: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
  
  // Validate GitHub URL
  isGitHubUrl: (url: string): boolean => {
    return validationUtils.isValidUrl(url) && url.includes('github.com');
  },
  
  // Clean tech stack input
  cleanTechStack: (input: string): string[] => {
    return input
      .split(',')
      .map(tech => tech.trim())
      .filter(tech => tech.length > 0)
      .slice(0, 20); // Limit to 20 technologies
  },
  
  // Validate image file
  isValidImageFile: (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 2 * 1024 * 1024; // 2MB
    
    return validTypes.includes(file.type) && file.size <= maxSize;
  },
};
