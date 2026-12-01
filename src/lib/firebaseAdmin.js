// src/lib/firebaseAdmin.js
// firebase-admin v14 removed the namespaced `admin.*` API; use the modular entry points.
import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

function createApp() {
    let privateKey = process.env.FIREBASE_PRIVATE_KEY;
    // Normalize newlines if the key was pasted as a single line
    if (privateKey && privateKey.includes('\\n')) {
        privateKey = privateKey.replace(/\\n/g, '\n');
    }

    return initializeApp({
        credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey,
        }),
        storageBucket:
            process.env.FIREBASE_STORAGE_BUCKET ||
            process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
}

const app = getApps().length ? getApp() : createApp();

export const adminAuth = getAuth(app);
export const adminDb = getFirestore(app);
export const adminFieldValue = FieldValue;
