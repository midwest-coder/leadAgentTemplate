import * as admin from 'firebase-admin';

if (!admin.apps.length) {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || 'studio-7211936199-68fd4';

    // Set FIRESTORE_EMULATOR_HOST if emulator flag is true
    if (process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATOR === 'true' || process.env.USE_FIREBASE_EMULATOR === 'true') {
        process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
        process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
        process.env.FIREBASE_STORAGE_EMULATOR_HOST = '127.0.0.1:9199';
        console.log('Firebase Admin connected to local emulators');
    }

    admin.initializeApp({
        projectId,
    });
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
