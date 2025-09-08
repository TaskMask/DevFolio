// Real Firebase Firestore operations
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit as firestoreLimit,
  increment,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';
import { UserQuery, ProjectQuery, COLLECTIONS } from './firestore-types';

// User Operations
export const realUserOperations = {
  async createUser(userData: Record<string, unknown>): Promise<string> {
    if (!db) throw new Error('Firebase not configured');
    
    // Clean the data - remove undefined values and empty strings
    const cleanData = Object.entries(userData).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== '') {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, unknown>);
    
    const docRef = await addDoc(collection(db, COLLECTIONS.USERS), {
      ...cleanData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async getUser(userId: string): Promise<Record<string, unknown> | null> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.USERS, userId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    }
    return null;
  },

  async getUserById(userId: string): Promise<Record<string, unknown> | null> {
    return this.getUser(userId);
  },

  async getUserByHandle(handle: string): Promise<Record<string, unknown> | null> {
    if (!db) throw new Error('Firebase not configured');
    
    const q = query(
      collection(db, COLLECTIONS.USERS),
      where('handle', '==', handle),
      firestoreLimit(1)
    );
    
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    }
    return null;
  },

  async updateUser(userId: string, userData: Record<string, unknown>): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.USERS, userId);
    await updateDoc(docRef, {
      ...userData,
      updatedAt: serverTimestamp()
    });
  },

  async getUsers(queryOptions: UserQuery = {}): Promise<Record<string, unknown>[]> {
    if (!db) throw new Error('Firebase not configured');
    
    let q = query(collection(db, COLLECTIONS.USERS));
    
    if (queryOptions.branch) {
      q = query(q, where('branch', '==', queryOptions.branch));
    }
    
    if (queryOptions.year) {
      q = query(q, where('year', '==', queryOptions.year));
    }
    
    if (queryOptions.orderBy) {
      q = query(q, orderBy(queryOptions.orderBy, queryOptions.orderDirection || 'desc'));
    }
    
    if (queryOptions.limit) {
      q = query(q, firestoreLimit(queryOptions.limit));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    });
  }
};

// Project Operations
export const realProjectOperations = {
  async createProject(projectData: Record<string, unknown>): Promise<string> {
    if (!db) throw new Error('Firebase not configured');
    
    console.log('🔥 firebase-operations: createProject called with:', projectData);
    
    // Clean the data - remove undefined values and empty strings
    const cleanData = Object.entries(projectData).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== '') {
        acc[key] = value;
      } else {
        console.log(`🔥 firebase-operations: Skipping field '${key}' with value:`, value);
      }
      return acc;
    }, {} as Record<string, unknown>);
    
    console.log('🔥 firebase-operations: Clean data to save:', cleanData);
    
    const docRef = await addDoc(collection(db, COLLECTIONS.PROJECTS), {
      ...cleanData,
      likeCount: 0,
      commentCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async getProject(projectId: string): Promise<Record<string, unknown> | null> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    }
    return null;
  },

  async getProjectById(projectId: string): Promise<Record<string, unknown> | null> {
    return this.getProject(projectId);
  },

  async getProjects(queryOptions: ProjectQuery = {}): Promise<Record<string, unknown>[]> {
    if (!db) throw new Error('Firebase not configured');
    
    let q = query(collection(db, COLLECTIONS.PROJECTS));
    
    if (queryOptions.userId) {
      q = query(q, where('userId', '==', queryOptions.userId));
    }
    
    if (queryOptions.techStack && queryOptions.techStack.length > 0) {
      q = query(q, where('techStack', 'array-contains-any', queryOptions.techStack));
    }
    
    if (queryOptions.orderBy) {
      q = query(q, orderBy(queryOptions.orderBy, queryOptions.orderDirection || 'desc'));
    }
    
    if (queryOptions.limit) {
      q = query(q, firestoreLimit(queryOptions.limit));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    });
  },

  async updateProject(projectId: string, projectData: Record<string, unknown>): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(docRef, {
      ...projectData,
      updatedAt: serverTimestamp()
    });
  },

  async deleteProject(projectId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await deleteDoc(docRef);
  },

  async incrementLikeCount(projectId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(docRef, {
      likeCount: increment(1)
    });
  },

  async decrementLikeCount(projectId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(docRef, {
      likeCount: increment(-1)
    });
  },

  async incrementCommentCount(projectId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(docRef, {
      commentCount: increment(1)
    });
  },

  async decrementCommentCount(projectId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(docRef, {
      commentCount: increment(-1)
    });
  }
};

// Like Operations
export const realLikeOperations = {
  async createLike(likeData: Record<string, unknown>): Promise<string> {
    if (!db) throw new Error('Firebase not configured');
    
    // Clean the data - remove undefined values and empty strings
    const cleanData = Object.entries(likeData).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== '') {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, unknown>);
    
    const docRef = await addDoc(collection(db, COLLECTIONS.LIKES), {
      ...cleanData,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  async deleteLike(likeId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.LIKES, likeId);
    await deleteDoc(docRef);
  },

  async getUserLike(userId: string, projectId: string): Promise<Record<string, unknown> | null> {
    if (!db) throw new Error('Firebase not configured');
    
    const q = query(
      collection(db, COLLECTIONS.LIKES),
      where('userId', '==', userId),
      where('projectId', '==', projectId),
      firestoreLimit(1)
    );
    
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt
      };
    }
    return null;
  },

  async getProjectLikes(projectId: string): Promise<Record<string, unknown>[]> {
    if (!db) throw new Error('Firebase not configured');
    
    const q = query(
      collection(db, COLLECTIONS.LIKES),
      where('projectId', '==', projectId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt
      };
    });
  }
};

// Comment Operations
export const realCommentOperations = {
  async createComment(commentData: Record<string, unknown>): Promise<string> {
    if (!db) throw new Error('Firebase not configured');
    
    // Clean the data - remove undefined values and empty strings
    const cleanData = Object.entries(commentData).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== '') {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, unknown>);
    
    const docRef = await addDoc(collection(db, COLLECTIONS.COMMENTS), {
      ...cleanData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async getComment(commentId: string): Promise<Record<string, unknown> | null> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.COMMENTS, commentId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate?.() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
      };
    }
    return null;
  },

  async getComments(projectId: string, queryOptions: Record<string, unknown> = {}): Promise<Record<string, unknown>[]> {
    if (!db) throw new Error('Firebase not configured');
    
    try {
      // Try the optimized query first (requires composite index)
      let q = query(
        collection(db, COLLECTIONS.COMMENTS),
        where('projectId', '==', projectId)
      );
      
      // Add ordering if specified
      if (queryOptions.orderBy) {
        const direction = (queryOptions.orderDirection as 'asc' | 'desc') || 'desc';
        q = query(q, orderBy(queryOptions.orderBy as string, direction));
      } else {
        q = query(q, orderBy('createdAt', 'desc'));
      }
      
      // Add limit if specified
      if (queryOptions.limit) {
        q = query(q, firestoreLimit(queryOptions.limit as number));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.() || data.createdAt,
          updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
        };
      });
    } catch (error: unknown) {
      // If composite index error, fall back to simpler query and sort in memory
      const errorWithCode = error as { code?: string; message?: string };
      if (errorWithCode?.code === 'failed-precondition' && errorWithCode?.message?.includes('index')) {
        console.warn('🔥 Firebase: Composite index not available, using fallback query');
        
        const simpleQuery = query(
          collection(db, COLLECTIONS.COMMENTS),
          where('projectId', '==', projectId)
        );
        
        const querySnapshot = await getDocs(simpleQuery);
        let comments = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate?.() || data.createdAt,
            updatedAt: data.updatedAt?.toDate?.() || data.updatedAt
          };
        });
        
        // Sort in memory
        const orderBy = (queryOptions.orderBy as string) || 'createdAt';
        const orderDirection = (queryOptions.orderDirection as string) || 'desc';
        
        comments.sort((a, b) => {
          const aVal = (a as Record<string, unknown>)[orderBy];
          const bVal = (b as Record<string, unknown>)[orderBy];
          
          if (aVal instanceof Date && bVal instanceof Date) {
            return orderDirection === 'desc' ? bVal.getTime() - aVal.getTime() : aVal.getTime() - bVal.getTime();
          }
          
          // Convert to strings for comparison if not dates
          const aStr = String(aVal);
          const bStr = String(bVal);
          
          if (orderDirection === 'desc') {
            return bStr > aStr ? 1 : -1;
          } else {
            return aStr > bStr ? 1 : -1;
          }
        });
        
        // Apply limit if specified
        if (queryOptions.limit) {
          comments = comments.slice(0, queryOptions.limit as number);
        }
        
        return comments;
      }
      
      throw error;
    }
  },

  async updateComment(commentId: string, commentData: Record<string, unknown>): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.COMMENTS, commentId);
    await updateDoc(docRef, {
      ...commentData,
      updatedAt: serverTimestamp()
    });
  },

  async deleteComment(commentId: string): Promise<void> {
    if (!db) throw new Error('Firebase not configured');
    
    const docRef = doc(db, COLLECTIONS.COMMENTS, commentId);
    await deleteDoc(docRef);
  }
};
