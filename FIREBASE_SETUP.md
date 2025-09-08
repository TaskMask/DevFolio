# Firebase Setup Guide

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Firebase Client Configuration
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"

# Firebase Admin Configuration (for server-side operations)
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="your-service-account-email"
FIREBASE_PRIVATE_KEY="your-private-key"

# NextAuth.js (keep existing)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# UploadThing (keep existing)
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
```

## Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable the following services:
   - **Firestore Database** (for data storage)
   - **Authentication** (for user management)
   - **Storage** (for file uploads)

## Firestore Database Setup

1. Go to Firestore Database in Firebase Console
2. Create database in production mode
3. Set up the following collections:

### Collections Structure

```
users/
  - {userId}/
    - name: string
    - email: string
    - image?: string
    - handle: string (unique)
    - bio?: string
    - branch?: string
    - year?: number
    - createdAt: timestamp
    - updatedAt: timestamp

projects/
  - {projectId}/
    - userId: string
    - title: string
    - description: string
    - techStack: array
    - imageUrl?: string
    - githubUrl?: string
    - demoUrl?: string
    - likeCount: number
    - commentCount: number
    - createdAt: timestamp
    - updatedAt: timestamp

likes/
  - {likeId}/
    - userId: string
    - projectId: string
    - createdAt: timestamp

comments/
  - {commentId}/
    - userId: string
    - projectId: string
    - text: string
    - createdAt: timestamp
    - updatedAt: timestamp
```

## Firebase Authentication Setup

1. Go to Authentication in Firebase Console
2. Enable Google provider
3. Add your domain to authorized domains
4. Configure OAuth consent screen

## Firebase Storage Setup

1. Go to Storage in Firebase Console
2. Create a bucket
3. Set up security rules for file uploads

## Service Account Setup

1. Go to Project Settings > Service Accounts
2. Generate a new private key
3. Download the JSON file
4. Extract the values for environment variables:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`

## Security Rules

### Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read all user data
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Projects are readable by all, writable by authenticated users
    match /projects/{projectId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (request.auth.uid == resource.data.userId || 
         request.auth.uid == request.resource.data.userId);
    }
    
    // Likes are readable by all, writable by authenticated users
    match /likes/{likeId} {
      allow read: if true;
      allow create, delete: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    // Comments are readable by all, writable by authenticated users
    match /comments/{commentId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (request.auth.uid == resource.data.userId || 
         request.auth.uid == request.resource.data.userId);
    }
  }
}
```

### Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /project-images/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /avatars/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Testing Firebase Integration

1. Start the development server: `npm run dev`
2. Visit `http://localhost:3000/project/new`
3. Create a project to test Firestore integration
4. Check Firebase Console to see the data

## Features

- ✅ **Firestore Database** - Real-time data storage
- ✅ **Firebase Authentication** - User management
- ✅ **Firebase Storage** - File uploads
- ✅ **Real-time Updates** - Live data synchronization
- ✅ **Offline Support** - Works without internet
- ✅ **Scalable** - Handles millions of users
- ✅ **Secure** - Built-in security rules
- ✅ **Type-safe** - Full TypeScript support
