import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getAuth } from "firebase-admin/auth";
import { initAdmin } from "@/lib/firebase-admin";

const f = createUploadthing();

// Initialize Firebase Admin
initAdmin();

const handleAuth = async ({ req }: { req: Request }) => {
  try {
    const authorization = req.headers.get("authorization");
    if (!authorization || !authorization.startsWith('Bearer ')) {
      throw new UploadThingError("Unauthorized: No token provided");
    }
    const token = authorization.split('Bearer ')[1];
    const decodedToken = await getAuth().verifyIdToken(token);
    const { uid } = decodedToken;
    
    if (!uid) {
      throw new UploadThingError("Unauthorized: Invalid token");
    }
    
    return { userId: uid };
  } catch (error) {
    console.error("Authentication error in UploadThing:", error);
    throw new UploadThingError("Unauthorized: Could not verify token");
  }
};


// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  projectImageUploader: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    // Set permissions and file types for this FileRoute
    .middleware(handleAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);
      console.log("file url", file.url);

      // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
      return { uploadedBy: metadata.userId, url: file.url };
    }),
};

export type OurFileRouter = typeof ourFileRouter;
