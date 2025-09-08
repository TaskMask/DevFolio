# Authentication Setup Guide

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/devfolio"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# UploadThing
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" and create OAuth 2.0 Client ID
5. Set authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
6. Copy the Client ID and Client Secret to your `.env.local` file

## NextAuth Secret

Generate a random secret key:

```bash
openssl rand -base64 32
```

Or use any random string generator.

## Database Migration

After setting up your database, run:

```bash
npx prisma migrate dev
npx prisma generate
```

## Testing Authentication

1. Start the development server: `npm run dev`
2. Visit `http://localhost:3000/auth/signin`
3. Click "Continue with Google"
4. Use your @smit.edu email address
5. You should be redirected to the feed page

## Features

- ✅ Google OAuth integration
- ✅ @smit.edu email restriction
- ✅ Session management
- ✅ Protected routes
- ✅ User profile display
- ✅ Sign out functionality
- ✅ Error handling
