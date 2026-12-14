// Firebase settings for online accounts.
// 1. In the Firebase console, open your project → Project settings → Your apps → Web app → "SDK setup and configuration" → Config.
// 2. Copy the values into the object below, replacing every PASTE_… placeholder.
// 3. Upload this file to GitHub together with the rest of the app.
// While the placeholders are still here, the game works normally, but only "Play as guest" is available.
window.SUDOKU_FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
  // Optional, for push notifications while the app is closed: Project settings → Cloud Messaging → Web Push certificates → Key pair.
  vapidKey: "PASTE_VAPID_KEY"
};
