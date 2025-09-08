// Firestore operations - switch between real and mock based on Firebase configuration
import { db } from './firebase';
import { 
  userOperations as mockUserOperations, 
  projectOperations as mockProjectOperations, 
  likeOperations as mockLikeOperations, 
  commentOperations as mockCommentOperations 
} from './mock-firebase';

// Import real Firebase operations
import {
  realUserOperations,
  realProjectOperations,
  realLikeOperations,
  realCommentOperations
} from './firebase-operations';

// Check if Firebase is properly configured by checking environment variables
const isFirebaseConfigured = process.env.NEXT_PUBLIC_FIREBASE_API_KEY && 
  !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('your-') &&
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
  !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID.includes('your-') &&
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'your-api-key' &&
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'your-project-id';

const useRealFirebase = !!db && isFirebaseConfigured;

console.log(`🔥 Using ${useRealFirebase ? 'REAL' : 'MOCK'} Firebase operations`);

if (useRealFirebase) {
  console.log('✅ Firebase configured - using real operations');
} else {
  console.log('⚠️ Firebase not configured - using mock operations');
}

// Export real Firebase operations when available, otherwise use mock
export const userOperations = useRealFirebase ? realUserOperations : mockUserOperations;
export const projectOperations = useRealFirebase ? realProjectOperations : mockProjectOperations;
export const likeOperations = useRealFirebase ? realLikeOperations : mockLikeOperations;
export const commentOperations = useRealFirebase ? realCommentOperations : mockCommentOperations;