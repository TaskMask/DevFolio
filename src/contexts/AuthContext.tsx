'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  User, 
  signOut, 
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (data: { displayName?: string; photoURL?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Google sign-in
  const signInWithGoogle = async () => {
    if (!auth) {
      // Mock authentication for development - use the existing mock user
      const mockUser = {
        uid: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
        email: 'demo@example.com',
        displayName: 'Demo User',
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        emailVerified: true,
        isAnonymous: false,
        metadata: {},
        providerData: [],
        refreshToken: 'mock-refresh-token',
        tenantId: null,
        phoneNumber: null,
        providerId: 'google.com',
        delete: async () => {},
        getIdToken: async () => 'mock-id-token',
        getIdTokenResult: async () => ({ token: 'mock-id-token', authTime: new Date().toISOString(), issuedAtTime: new Date().toISOString(), expirationTime: new Date(Date.now() + 3600000).toISOString(), signInProvider: 'google.com', signInSecondFactor: null, claims: {} }),
        reload: async () => {},
        toJSON: () => ({})
      } as User;
      setUser(mockUser);
      return;
    }
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      await createUserDocument(user);
      setUser(user);
    } catch (error) {
      console.error('❌ Google sign-in error:', error);
      throw error;
    }
  };
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Create or update user document in Firestore
  const createUserDocument = async (user: User, additionalData?: Record<string, unknown>) => {
    if (!user || !db) return;

    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      const { displayName, email, photoURL } = user;
      const createdAt = new Date();
      
      // Generate a unique handle from email
      const handle = email?.split('@')[0] || `user_${user.uid.slice(0, 8)}`;
      
      try {
        await setDoc(userRef, {
          displayName,
          email,
          photoURL,
          handle,
          createdAt,
          ...additionalData
        });
        console.log('✅ User document created in Firestore');
      } catch (error) {
        console.error('❌ Error creating user document:', error);
      }
    }
  };


  // Sign in with email and password
  const signInWithEmail = async (email: string, password: string) => {
    if (!auth) {
      // Mock authentication for development - use the existing mock user
      console.log('🔧 Using mock authentication for development');
      const mockUser = {
        uid: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
        email: 'demo@example.com',
        displayName: 'Demo User',
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        emailVerified: true,
        isAnonymous: false,
        metadata: {},
        providerData: [],
        refreshToken: 'mock-refresh-token',
        tenantId: null,
        phoneNumber: null,
        providerId: 'password',
        delete: async () => {},
        getIdToken: async () => 'mock-id-token',
        getIdTokenResult: async () => ({ token: 'mock-id-token', authTime: new Date().toISOString(), issuedAtTime: new Date().toISOString(), expirationTime: new Date(Date.now() + 3600000).toISOString(), signInProvider: 'password', signInSecondFactor: null, claims: {} }),
        reload: async () => {},
        toJSON: () => ({})
      } as User;
      setUser(mockUser);
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error('❌ Email sign-in error:', error);
      throw error;
    }
  };

  // Sign up with email and password
  const signUpWithEmail = async (email: string, password: string, name: string) => {
    if (!auth) {
      // Mock authentication for development - use the existing mock user
      console.log('🔧 Using mock authentication for development');
      const mockUser = {
        uid: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2',
        email: 'demo@example.com',
        displayName: 'Demo User',
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        emailVerified: true,
        isAnonymous: false,
        metadata: {},
        providerData: [],
        refreshToken: 'mock-refresh-token',
        tenantId: null,
        phoneNumber: null,
        providerId: 'password',
        delete: async () => {},
        getIdToken: async () => 'mock-id-token',
        getIdTokenResult: async () => ({ token: 'mock-id-token', authTime: new Date().toISOString(), issuedAtTime: new Date().toISOString(), expirationTime: new Date(Date.now() + 3600000).toISOString(), signInProvider: 'password', signInSecondFactor: null, claims: {} }),
        reload: async () => {},
        toJSON: () => ({})
      } as User;
      setUser(mockUser);
      return;
    }
    
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      const user = result.user;
      // Update the user's display name
      await updateProfile(user, { displayName: name });
      // Create user document in Firestore
      await createUserDocument(user, { displayName: name });
    } catch (error) {
      console.error('❌ Email sign-up error:', error);
      throw error;
    }
  };

  // Sign out
  const logout = async () => {
    if (!auth) {
      // Mock authentication for development
      console.log('🔧 Using mock authentication for development');
      setUser(null);
      return;
    }
    
    try {
      await signOut(auth);
    } catch (error) {
      console.error('❌ Sign-out error:', error);
      throw error;
    }
  };

  // Update user profile
  const updateUserProfile = async (data: { displayName?: string; photoURL?: string }) => {
    if (!user) throw new Error('No user logged in');
    if (!db) throw new Error('Firebase not configured');
    
    try {
      await updateProfile(user, data);
      
      // Update Firestore document
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, data, { merge: true });
    } catch (error) {
      console.error('❌ Profile update error:', error);
      throw error;
    }
  };

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
      
      if (user) {
        await createUserDocument(user);
      }
    });

    return unsubscribe;
  }, []);

  const value: AuthContextType = {
  user,
  loading,
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  logout,
  updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
