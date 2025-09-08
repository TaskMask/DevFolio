# 🔥 Firebase Authentication Setup Guide

## Step 1: Firebase Console Configuration

### 1.1 Enable Authentication
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `devfolio-ce5b6`
3. Go to **Authentication** in the left sidebar
4. Click **Get Started**
5. Go to **Sign-in method** tab
6. Enable **Google** provider:
   - Click on Google
   - Toggle **Enable**
   - Set **Project support email** to your email
   - Add **Authorized domains**: `localhost` (for development)
   - Click **Save**

### 1.2 Enable Email/Password Authentication
1. In the same **Sign-in method** tab
2. Enable **Email/Password** provider:
   - Click on Email/Password
   - Toggle **Enable** for both options
   - Click **Save**

### 1.3 Configure OAuth Consent Screen
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your Firebase project: `devfolio-ce5b6`
3. Go to **APIs & Services** > **OAuth consent screen**
4. Configure the consent screen:
   - **User Type**: External
   - **App name**: DevFolio
   - **User support email**: Your email
   - **Developer contact**: Your email
   - **Authorized domains**: Add `smit.edu`
   - **Scopes**: Add `email`, `profile`, `openid`
5. Click **Save and Continue**

## Step 2: Get Service Account Key

### 2.1 Generate Private Key
1. Go back to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `devfolio-ce5b6`
3. Go to **Project Settings** (gear icon)
4. Go to **Service accounts** tab
5. Click **Generate new private key**
6. Download the JSON file
7. **Keep this file secure - never commit it to git!**

### 2.2 Extract Credentials
From the downloaded JSON file, you'll need:
- `project_id`
- `client_email`
- `private_key`

## Step 3: Update Environment Variables

Update your `env.local` file with the following:

```env
# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="devfolio-secret-key-2024-smit-student-projects"

# Google OAuth (Get from Firebase Console > Project Settings > General)
GOOGLE_CLIENT_ID="your-google-client-id-from-firebase"
GOOGLE_CLIENT_SECRET="your-google-client-secret-from-firebase"

# Firebase Client Configuration (Already configured)
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyBgiARHdCfamWE-aZ4ssHDGwczuG2Y4HWM"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="ydevfolio-ce5b6.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="devfolio-ce5b6"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="devfolio-ce5b6.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="339500326175"
NEXT_PUBLIC_FIREBASE_APP_ID="1:339500326175:web:29d1eec5916bd62306e42a"

# Firebase Admin Configuration (From service account JSON)
FIREBASE_PROJECT_ID="devfolio-ce5b6"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@devfolio-ce5b6.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

## Step 4: Get Google OAuth Credentials

### 4.1 From Firebase Console
1. Go to **Project Settings** > **General** tab
2. Scroll down to **Your apps** section
3. Click on your web app
4. Copy the **Web API Key** (this is your `GOOGLE_CLIENT_ID`)
5. For `GOOGLE_CLIENT_SECRET`, you need to:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Select your project
   - Go to **APIs & Services** > **Credentials**
   - Find your OAuth 2.0 Client ID
   - Copy the **Client Secret**

## Step 5: Enable Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `devfolio-ce5b6`
3. Go to **Firestore Database** in the left sidebar
4. Click **Create database**
5. Choose **Start in test mode** (for development)
6. Select a location (choose closest to you)
7. Click **Done**

## Step 6: Test the Configuration

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Go to `http://localhost:3000`

3. Try the authentication:
   - **Email/Password**: Use any @smit.edu email
   - **Google OAuth**: Should work with your Google account

## Troubleshooting

### Common Issues:

1. **"Firebase not configured"** - Check that all environment variables are set correctly
2. **"Invalid API key"** - Verify your Firebase API key
3. **"Domain not authorized"** - Add `localhost` to authorized domains in Firebase
4. **"OAuth consent screen"** - Make sure it's configured in Google Cloud Console
5. **"Service account"** - Ensure the private key is properly formatted with `\n` for newlines

### Security Notes:

- Never commit your `env.local` file to git
- Keep your service account key secure
- Use environment variables in production
- Regularly rotate your secrets

## Next Steps

Once Firebase is configured:
1. Test email/password authentication
2. Test Google OAuth
3. Verify user data is stored in Firestore
4. Test protected routes
5. Deploy to production with proper environment variables
