# Firebase Setup Guide

## Step-by-Step Instructions

### 1. Create Firebase Project
- Go to: https://console.firebase.google.com
- Click "Add project"
- Name your project (e.g., "my-pump-app")
- Disable Google Analytics (optional)
- Click "Create project"

### 2. Register Web App
- Click the Web icon (`</>`)
- Give it a nickname
- Click "Register app"
- **COPY the configuration values shown**

### 3. Enable Authentication
- Go to: Build → Authentication
- Click "Get started"
- Enable "Email/Password" sign-in method
- Click "Save"

### 4. Enable Firestore Database
- Go to: Build → Firestore Database
- Click "Create database"
- Choose "Start in test mode"
- Select your location
- Click "Enable"

### 5. Copy Your Firebase Config
After registering your app, you'll see something like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",                          // ← Copy this
  authDomain: "my-project.firebaseapp.com",      // ← Copy this
  projectId: "my-project",                        // ← Copy this
  storageBucket: "my-project.appspot.com",       // ← Copy this
  messagingSenderId: "123456789",                 // ← Copy this
  appId: "1:123456789:web:abc123",               // ← Copy this
  measurementId: "G-ABC123"                       // ← Copy this
};
```

### 6. Create .env File
1. Open your project folder in File Explorer
2. Create a new file named `.env` (with the dot at the beginning)
3. Copy the template below and replace the values with YOUR Firebase values:

```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=my-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-project
VITE_FIREBASE_STORAGE_BUCKET=my-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-ABC123
```

### 7. Restart Your Dev Server
After creating the `.env` file:
1. Stop the running server (Ctrl+C in terminal)
2. Run: `npm run dev`
3. Open: http://localhost:5173

## How to Find Your Config Later

If you need to find your Firebase config again:

1. Go to: https://console.firebase.google.com
2. Select your project
3. Click the gear icon (⚙️) next to "Project Overview"
4. Click "Project settings"
5. Scroll down to "Your apps" section
6. You'll see your web app with the config

## Important Security Notes

⚠️ **DO NOT** commit the `.env` file to GitHub or share it publicly!
⚠️ The `.env` file is already in `.gitignore` to protect your credentials

## Need Help?

If you get stuck at any step, just ask for help with the specific step number!

