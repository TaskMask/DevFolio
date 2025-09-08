# DevFolio Database Setup

## PostgreSQL Database Configuration

### Option 1: Local PostgreSQL (Recommended for Development)

1. **Install PostgreSQL**:
   ```bash
   # macOS with Homebrew
   brew install postgresql
   brew services start postgresql
   
   # Create database
   createdb devfolio
   ```

2. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/devfolio?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   UPLOADTHING_SECRET="your-uploadthing-secret"
   UPLOADTHING_APP_ID="your-uploadthing-app-id"
   ```

### Option 2: Cloud PostgreSQL (Recommended for Production)

**Free Options:**
- **Neon**: https://neon.tech (Free tier with 0.5GB)
- **Supabase**: https://supabase.com (Free tier with 500MB)
- **Railway**: https://railway.app (Free tier with usage limits)

### Database Migration Commands

```bash
# Generate Prisma client
npx prisma generate

# Create and apply migration
npx prisma migrate dev --name init

# Reset database (if needed)
npx prisma migrate reset

# View database in Prisma Studio
npx prisma studio
```

## Database Schema Overview

### User Model
- **id**: Unique identifier (cuid)
- **name**: Full name from OAuth
- **email**: SMIT email (unique)
- **image**: Profile picture URL
- **handle**: Unique username (auto-generated)
- **bio**: Optional bio text
- **branch**: Academic branch (CS, IT, etc.)
- **year**: Academic year

### Project Model
- **id**: Unique identifier (cuid)
- **userId**: Reference to user
- **title**: Project title
- **description**: Project description
- **techStack**: Array of technology tags
- **imageUrl**: Project screenshot/image
- **githubUrl**: GitHub repository link
- **demoUrl**: Live demo link
- **likeCount**: Cached like count
- **commentCount**: Cached comment count

### Like Model
- **id**: Unique identifier (cuid)
- **userId**: User who liked
- **projectId**: Project that was liked
- **Unique constraint**: Prevents duplicate likes

### Comment Model
- **id**: Unique identifier (cuid)
- **userId**: User who commented
- **projectId**: Project that was commented on
- **text**: Comment content

## Database Operations

The application includes pre-built database operations in `/src/lib/db.ts`:

- **User Operations**: Create, find by email/handle, generate unique handles
- **Project Operations**: Create, get feed, search, trending projects
- **Like Operations**: Toggle likes, check if user liked
- **Comment Operations**: Create, get by project, delete with pagination

## Next Steps

1. Set up your PostgreSQL database (local or cloud)
2. Configure your `.env` file with the DATABASE_URL
3. Run `npx prisma migrate dev` to apply the schema
4. Use `npx prisma studio` to view and manage your data
