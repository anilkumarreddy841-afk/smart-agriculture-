// Firebase client configuration
// This file initializes the Firebase app and exports the services we need.
//
// To get your Firebase config values:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project (or select an existing one)
// 3. Click the "Project settings" (gear icon) → "Your apps"
// 4. Click "Add app" → "Web" and register your app
// 5. Copy the firebaseConfig object below
//
// IMPORTANT: All values must be prefixed with VITE_ so Vite exposes them
// to the client-side code.

import { initializeApp } from 'firebase/app'
import {
    getAuth,
    GoogleAuthProvider,
    EmailAuthProvider,
    GithubAuthProvider,
} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

// Warn early if config is missing so developers know what to do
if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'your-api-key') {
    console.warn(
        'Firebase configuration is missing or incomplete. ' +
        'Please add your Firebase config values to the .env file. ' +
        'See FIREBASE_SETUP.md for step-by-step instructions.'
    )
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize services
export const auth = getAuth(app)
export const db = getFirestore(app)

// Auth providers
export const googleProvider = new GoogleAuthProvider()
export const emailProvider = new EmailAuthProvider()
export const githubProvider = new GithubAuthProvider()

// Configure Google provider with additional scopes if needed
googleProvider.setCustomParameters({
    prompt: 'select_account',
})

export default app
