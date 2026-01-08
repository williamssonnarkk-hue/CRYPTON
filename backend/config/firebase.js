import admin from 'firebase-admin';

const initializeFirebase = () => {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length === 0) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        }),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      });
      console.log('Firebase initialized successfully');
    }
    return admin.storage().bucket();
  } catch (error) {
    console.error('Firebase initialization error:', error.message);
    // Return null if Firebase is not configured
    return null;
  }
};

export default initializeFirebase;
