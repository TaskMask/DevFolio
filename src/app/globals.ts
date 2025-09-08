// UploadThing configuration
export const UPLOADTHING_CONFIG = {
  // Maximum file size for project images
  MAX_PROJECT_IMAGE_SIZE: "2MB",
  
  // Allowed file types
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  
  // Maximum file count
  MAX_FILES: 1,
  
  // Upload endpoints
  ENDPOINTS: {
    PROJECT_IMAGE: "projectImageUploader",
    AVATAR: "avatarUploader",
  },
} as const;

// File upload utilities
export const uploadUtils = {
  // Validate file type
  isValidImageType: (file: File): boolean => {
    return UPLOADTHING_CONFIG.ALLOWED_IMAGE_TYPES.includes(file.type as "image/jpeg" | "image/png" | "image/webp");
  },
  
  // Validate file size (2MB = 2 * 1024 * 1024 bytes)
  isValidImageSize: (file: File): boolean => {
    const maxSizeBytes = 2 * 1024 * 1024; // 2MB
    return file.size <= maxSizeBytes;
  },
  
  // Format file size for display
  formatFileSize: (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },
  
  // Get file extension
  getFileExtension: (filename: string): string => {
    return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2);
  },
};
