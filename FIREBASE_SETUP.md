# Firebase Authentication Setup Guide

This project uses **Firebase Authentication** for all user authentication needs.
This guide walks you through setting up your Firebase project and connecting it
to the application.

---

## Table of Contents

1. [Create a Firebase Project](#1-create-a-firebase-project)
2. [Register Your Web App](#2-register-your-web-app)
3. [Configure Environment Variables](#3-configure-environment-variables)
4. [Enable Authentication Providers](#4-enable-authentication-providers)
5. [Set Up Firestore Database](#5-set-up-firestore-database)
6. [Configure Authorized Domains](#6-configure-authorized-domains)
7. [Verify the Setup](#7-verify-the-setup)

---

## 1. Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Sign in with your Google account (or create one if you don't have one).
3. Click **"Add project"** and follow the prompts:
   - Enter a project name (e.g., `farmers-market`).
   - Accept the terms and click **Create project**.
4. Wait for the project to be created (this may take a minute).

---

## 2. Register Your Web App

1. In the Firebase Console, go to your project's **Overview** page.
2. Click the **</>** (Web) icon to add a web app.
3. Give your app a nickname (e.g., `farmers-market-web`).
4. Check **"Also set up Firebase Hosting for this app"** (optional, but recommended for production).
5. Click **Register app**.
6. You will see a `firebaseConfig` object that looks like this:

```js
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

---

## 3. Configure Environment Variables

1. Open the `.env` file in the root of this project.
2. Replace the placeholder values with the ones from your Firebase config:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

> **Important:** All variables **must** be prefixed with `VITE_` so that Vite
> exposes them to the client-side code.

3. Save the file.

---

## 4. Enable Authentication Providers

1. In the Firebase Console, go to **Authentication** → **Sign-in method**.
2. Enable the following providers:

### Email/Password
- Click **Email/Password** and toggle it **ON**.
- Enable **"Email link (passwordless sign-in)"** if you want to support
  passwordless login (optional).

### Google
- Click **Google** and toggle it **ON**.
- Select or create a Google Cloud project.
- Enter a support email.
- Click **Save**.

### (Optional) Other Providers
- You can also enable **GitHub**, **Apple**, **Microsoft**, etc. from the same
  page.

---

## 5. Set Up Firestore Database

User profiles are stored in **Cloud Firestore**. Follow these steps to set up
the database:

1. In the Firebase Console, go to **Firestore Database** → **Create database**.
2. Choose **Start in test mode** (you can lock it down later with security rules).
3. Choose a location close to your users (e.g., `asia-south1` for India).
4. Click **Enable**.

### Firestore Security Rules

Replace the default rules with the following to ensure users can only read and
write their own profile data:

```javascript
rules_version = `2;
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Firestore Indexes

If you plan to query users by `role` or other fields, you may need to create
composite indexes. Firestore will provide a direct link to create the index
when you encounter a query that requires one.

---

## 6. Configure Authorized Domains

1. In the Firebase Console, go to **Authentication** → **Settings** (gear icon)
   → **Authorized domains**.
2. Add your local development domain:
   - `localhost`
3. For production, add your custom domain (e.g., `yourdomain.com`).

---

## 7. Verify the Setup

1. Install dependencies (if you haven't already):

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.
4. Try the following flows:
   - **Register** a new account at `/register`.
   - **Log in** at `/login` with email/password.
   - **Sign in with Google** using the "Continue with Google" button.
   - **Reset password** via `/forgot-password`.
   - Access a **protected route** (e.g., `/dashboard/farmer`) — you should be
     redirected to `/login` if not authenticated.
   - After logging in, you should be redirected back to the protected route.

---

## Project Structure (Auth-Related Files)

```
src/
├── firebase.js              # Firebase app initialization & service exports
├── contexts/
│   └── AuthContext.jsx      # React context providing auth state & methods
├── components/
│   ├── ProtectedRoute.jsx   # Route guard for authenticated pages
│   ├── Navbar.jsx           # Shows Login/Register or ProfileMenu based on auth
│   └── ProfileMenu.jsx      # User dropdown with profile info & logout
├── pages/
│   ├── Login.jsx            # Email/password + Google sign-in
│   ├── Register.jsx         # Email/password sign-up with role selection
│   ├── ForgotPassword.jsx   # Sends password reset email
│   ├── ResetPassword.jsx    # Handles the reset link from email
│   ├── FarmerDashboard.jsx  # Protected — shows farmer-specific data
│   └── ExpertDashboard.jsx  # Protected — shows expert-specific data
```

---

## Auth Context API

The `useAuth()` hook provides the following:

| Property / Method       | Type       | Description                                      |
| ----------------------- | ---------- | ------------------------------------------------ |
| `user`                  | `object`   | The current Firebase user object (or `null`).    |
| `profile`               | `object`   | The user's Firestore profile document (or `null`).|
| `loading`               | `boolean`  | `true` while checking initial auth state.        |
| `signUp(formData)`      | `function` | Register with email/password + create profile.   |
| `signIn(email, pass)`   | `function` | Sign in with email/password.                     |
| `signInWithGoogle()`    | `function` | Sign in with Google OAuth.                       |
| `signOut()`             | `function` | Sign out the current user.                       |
| `resetPassword(email)`  | `function` | Send a password reset email.                     |
| `updateUserProfile(updates)` | `function` | Update the user's profile in Firestore.     |

---

## Troubleshooting

### "Firebase configuration is missing or incomplete"
Make sure your `.env` file has all six `VITE_FIREBASE_*` variables filled in
with real values from your Firebase project.

### "auth/invalid-api-key"
The `VITE_FIREBASE_API_KEY` in your `.env` is incorrect. Double-check it
against the Firebase Console.

### Google sign-in not working
- Ensure the **Google** provider is enabled in the Firebase Console.
- Ensure `http://localhost` is in the **Authorized domains** list.
- Ensure `http://localhost:3000` is in the **Authorized redirect URIs** under
  Authentication → Sign-in method → Google → Edit (pencil icon).

### Firestore rules rejection
If you see permission errors when reading/writing profiles, check your
Firestore security rules in the Firebase Console.

---

## Next Steps

- [ ] Set up **email verification** enforcement (redirect unverified users).
- [ ] Add **role-based access control** (e.g., only experts can access
      `/dashboard/expert`).
- [ ] Configure **Firebase Hosting** for production deployment.
- [ ] Set up **Cloud Functions** for server-side logic (e.g., notifications).
- [ ] Add **password strength validation** on the client and server.
