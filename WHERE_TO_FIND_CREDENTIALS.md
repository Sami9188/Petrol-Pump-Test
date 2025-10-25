# Where to Find Firebase Credentials - Visual Guide

## You're Already in Firebase! Here's What to Do Next:

### Step 1: Add a Web App (If you haven't already)
1. Look for `+ Add app` button on your Firebase project page
2. Click the **Web icon** `</>`
3. Give it a nickname: "Pump Web App"
4. Click "Register app"

### Step 2: Get Your Credentials
After registering, you'll see a screen with your config.

**OR if you already registered:**

1. Click the **⚙️ gear icon** (top left, next to "Project Overview")
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. You'll see your web app
5. Look for the `firebaseConfig` object

### Step 3: Copy These Values:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",                    // ← Your API Key
  authDomain: "pump-test.firebaseapp.com", // ← Your Auth Domain  
  projectId: "pump-test",                   // ← Your Project ID
  storageBucket: "pump-test.appspot.com",  // ← Your Storage Bucket
  messagingSenderId: "123456789",           // ← Your Sender ID
  appId: "1:123456789:web:abc123",         // ← Your App ID
  measurementId: "G-ABC123"                 // ← Your Measurement ID
};
```

### Step 4: Create .env File

Open Notepad and paste this (with YOUR values):

```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=pump-test.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pump-test
VITE_FIREBASE_STORAGE_BUCKET=pump-test.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-ABC123
```

Save as: `.env` (with the dot!) in your project folder:
`C:\Users\muham\Downloads\pumpv2-main\pumpv2-main\.env`

### Important Notes:
- Don't include quotes around the values
- Replace ALL the example values with your actual values from Firebase
- The file name must be exactly `.env` (with a dot at the start)

