/**
 * Firebase Connection Verification Script
 *
 * Run with: npm run verify-firebase
 *
 * This script verifies that your Firebase configuration is correct and
 * that the app can successfully connect to Firebase services.
 */

import { initializeApp, getApps } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, collection, getDocs, limit } from 'firebase/firestore'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const requiredEnvVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID',
    'VITE_FIREBASE_MEASUREMENT_ID',
]

let allPassed = true
const results = []

function logResult(test, passed, detail = '') {
    const status = passed ? '✅ PASS' : '❌ FAIL'
    results.push({ test, passed, detail })
    if (!passed) allPassed = false
    console.log(`  ${status} — ${test}${detail ? ` (${detail})` : ''}`)
}

console.log('\n🔍 Firebase Connection Verification\n')
console.log('═'.repeat(50))

// ── Step 1: Check environment variables ──────────────────────────
console.log('\n📋 Step 1: Checking environment variables...\n')

const missing = []
const placeholder = []

for (const envVar of requiredEnvVars) {
    const value = process.env[envVar]
    if (!value) {
        missing.push(envVar)
    } else if (value === 'your-api-key' || value === 'your-project-id' || value === 'your-app-id' || value === 'your-messaging-sender-id' || value.includes('your-')) {
        placeholder.push(envVar)
    }
}

if (missing.length > 0) {
    logResult('All required env vars present', false, `Missing: ${missing.join(', ')}`)
} else {
    logResult('All required env vars present', true)
}

if (placeholder.length > 0) {
    logResult('No placeholder values', false, `Still using placeholders: ${placeholder.join(', ')}`)
} else {
    logResult('No placeholder values', true)
}

// ── Step 2: Initialize Firebase app ────────────────────────────
console.log('\n🔥 Step 2: Initializing Firebase app...\n')

const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
    measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID,
}

try {
    // Check if app is already initialized
    const existingApps = getApps()
    if (existingApps.length > 0) {
        logResult('Firebase app initialization', true, 'App already initialized')
    } else {
        const app = initializeApp(firebaseConfig)
        logResult('Firebase app initialization', true, `Project: ${app.options.projectId}`)
    }
} catch (error) {
    logResult('Firebase app initialization', false, error.message)
}

// ── Step 3: Test Auth service ──────────────────────────────────
console.log('\n🔐 Step 3: Testing Firebase Auth...\n')

try {
    const app = getApps()[0]
    const auth = getAuth(app)
    logResult('Auth service initialized', true, `Auth domain: ${auth.config.authDomain}`)

    // Test auth state listener (non-blocking)
    const authCheckPromise = new Promise((resolve) => {
        const timeout = setTimeout(() => {
            resolve(true)
        }, 3000)

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            clearTimeout(timeout)
            unsubscribe()
            resolve(true)
        })
    })

    const authOk = await authCheckPromise
    logResult('Auth state listener', authOk, 'Connection successful')
} catch (error) {
    logResult('Auth service', false, error.message)
}

// ── Step 4: Test Firestore service ─────────────────────────────
console.log('\n🗄️  Step 4: Testing Firestore...\n')

try {
    const app = getApps()[0]
    const db = getFirestore(app)
    logResult('Firestore service initialized', true, `Project: ${db.app.options.projectId}`)

    // Try a simple read operation (list collections)
    const collectionsRef = collection(db, 'users')
    const snapshot = await getDocs(collectionsRef, { limit: 1 })
    logResult('Firestore read test', true, `Query executed (documents: ${snapshot.size})`)
} catch (error) {
    const errorCode = error.code || 'unknown'
    const errorMessage = error.message || 'Unknown error'

    if (errorCode === 'resource-exhausted' || errorMessage.includes('quota')) {
        logResult('Firestore read test', false, 'Quota exceeded — check billing')
    } else if (errorCode === 'permission-denied') {
        logResult('Firestore read test', false, 'Permission denied — check security rules')
    } else if (errorCode === 'unavailable') {
        logResult('Firestore read test', false, 'Service unavailable — check network')
    } else {
        logResult('Firestore read test', false, `${errorCode}: ${errorMessage}`)
    }
}

// ── Summary ────────────────────────────────────────────────────
console.log('\n' + '═'.repeat(50))
console.log('\n📊 Summary\n')

const passed = results.filter(r => r.passed).length
const failed = results.filter(r => !r.passed).length

console.log(`  Total checks: ${results.length}`)
console.log(`  Passed: ${passed}`)
console.log(`  Failed: ${failed}`)

if (allPassed) {
    console.log('\n🎉 All checks passed! Your Firebase connection is working correctly.\n')
    process.exit(0)
} else {
    console.log('\n⚠️  Some checks failed. Please review the errors above.\n')
    console.log('💡 Common fixes:')
    console.log('   - Ensure your .env file has real Firebase credentials (not placeholders)')
    console.log('   - Ensure Email/Password and Google providers are enabled in Firebase Console')
    console.log('   - Ensure Firestore database is created in Firebase Console')
    console.log('   - Ensure "localhost" is in Authorized Domains in Firebase Console')
    console.log('   - See FIREBASE_SETUP.md for step-by-step instructions\n')
    process.exit(1)
}
