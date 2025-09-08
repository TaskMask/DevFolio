# DevFolio Upload Setup (UploadThing)

## UploadThing Configuration

DevFolio uses UploadThing for handling file uploads with the following configuration:

### Upload Endpoints

1. **Project Image Uploader** (`projectImageUploader`)
   - **Max file size**: 2MB
   - **File types**: JPG, PNG, WEBP
   - **Max files**: 1 per upload
   - **Purpose**: Project screenshots and images

2. **Avatar Uploader** (`avatarUploader`)
   - **Max file size**: 1MB
   - **File types**: JPG, PNG, WEBP
   - **Max files**: 1 per upload
   - **Purpose**: User profile pictures.

### Setup Instructions

1. **Create UploadThing Account**:
   - Visit https://uploadthing.com
   - Create a free account
   - Create a new app

2. **Configure Environment Variables**:
   Add to your `.env` file:
   ```env
   UPLOADTHING_SECRET="your-uploadthing-secret"
   UPLOADTHING_APP_ID="your-uploadthing-app-id"
   ```

3. **API Routes**:
   - **Upload endpoint**: `/api/uploadthing`
   - **Handles**: File upload, validation, and storage
   - **Returns**: Secure file URLs

### Features Implemented

✅ **Drag & Drop Upload**
- Beautiful drag-and-drop interface
- Real-time upload progress
- File validation and error handling

✅ **Image Preview**
- Instant preview after upload
- Hover effects with remove option
- Success indicators

✅ **Form Integration**
- Seamless integration with project creation
- State management for uploaded files
- Validation before form submission

✅ **Responsive Design**
- Works on all screen sizes
- Consistent with DevFolio's black aesthetic
- Smooth animations and transitions

### Usage in Components

```tsx
import ImageUpload from '@/components/ImageUpload';

// In your component
<ImageUpload 
  onUploadComplete={(url) => setImageUrl(url)}
  currentImage={imageUrl}
/>
```

### File Validation

The system automatically validates:
- File size (max 2MB for projects, 1MB for avatars)
- File types (JPG, PNG, WEBP only)
- Upload permissions (authenticated users only)
- Secure file handling and storage

### Security Features

- **Authentication required** for all uploads
- **File type validation** on both client and server
- **Size limits** to prevent abuse
- **Secure URLs** with UploadThing's CDN
- **Automatic cleanup** of unused files

### Fallback Options

If UploadThing is unavailable, the system can fall back to:
1. **Local file storage** with Next.js API routes
2. **Base64 encoding** for small images
3. **External image URLs** for development

## Next Steps

1. Set up your UploadThing account and get API keys
2. Configure environment variables
3. Test uploads in development
4. Deploy with production UploadThing settings
