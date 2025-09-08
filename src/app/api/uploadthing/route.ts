import { createRouteHandler } from "uploadthing/next";

import { ourFileRouter } from "./core";

// Export routes for Next.js App Router
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
  // UploadThing automatically uses UPLOADTHING_SECRET and UPLOADTHING_APP_ID from env
});
