# Firestore Indexes Required

## Comments Collection Index

To enable optimized comment queries, you need to create a composite index in Firestore.

### Method 1: Automatic Creation (Recommended)
1. Run the application and try to load comments on a project page
2. The console will show an error with a direct link to create the index
3. Click the link and it will automatically create the required index

### Method 2: Manual Creation
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `devfolio-ce5b6`
3. Navigate to Firestore Database → Indexes
4. Click "Create Index"
5. Configure the index:
   - **Collection**: `comments`
   - **Fields**:
     - `projectId` (Ascending)
     - `createdAt` (Descending)
   - **Query Scope**: Collection

### Index Configuration
```
Collection: comments
Fields:
  - projectId (Ascending)
  - createdAt (Descending)
```

### Error Link
If you see the composite index error, click this link:
https://console.firebase.google.com/v1/r/project/devfolio-ce5b6/firestore/indexes?create_composite=Ck9wcm9qZWN0cy9kZXZmb2xpby1jZTViNi9kYXRhYmFzZXMvKGRlZmF1bHQpL2NvbGxlY3Rpb25Hcm91cHMvY29tbWVudHMvaW5kZXhlcy9fEAEaDQoJcHJvamVjdElkEAEaDQoJY3JlYXRlZEF0EAIaDAoIX19uYW1lX18QAg

## Fallback Strategy
The application now includes automatic fallback:
- If the composite index is not available, it will use a simpler query
- Comments will be sorted in memory instead of on the server
- This ensures the app works even without the index (with slightly slower performance)

## Performance Notes
- With index: Optimal performance, server-side sorting
- Without index: Slower performance, client-side sorting
- Index creation is one-time and improves all future queries
