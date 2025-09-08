import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getAuth, Auth } from 'firebase-admin/auth';

let adminApp: App;
let adminDb: Firestore;
let adminAuth: Auth;

export function initAdmin() {
  if (getApps().length === 0) {
    const firebaseAdminConfig = {
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    };
    adminApp = initializeApp(firebaseAdminConfig);
  } else {
    adminApp = getApps()[0];
  }
  
  adminDb = getFirestore(adminApp);
  adminAuth = getAuth(adminApp);
}

export { adminDb, adminAuth, adminApp };
