// Firebase settings for online accounts.
// Values come from Firebase → Project settings → Your apps → Web app → Config.
window.SUDOKU_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAVWEnvWdDx39AAl2-huU1NP_Bh_0d4oNc",
  authDomain: "sudoku-hanan.firebaseapp.com",
  projectId: "sudoku-hanan",
  storageBucket: "sudoku-hanan.firebasestorage.app",
  messagingSenderId: "782008099083",
  appId: "1:782008099083:web:22419bb01166d6b226820e",
  // Alerts while the app is closed (see PUSH-SETUP.txt):
  // Firebase → Project settings → Cloud Messaging → Web Push certificates → Key pair
  vapidKey: "BACV2QvzdrfrS2ZNRGxFRBd48w8N9IBG-DlkqVk9pcyS-xLhf6TFItTkj8wHzc3lgn6y75NSGz6tYSUGq-uYEoA",
  // The address of your Cloudflare Worker, e.g. https://sudoku-push.yourname.workers.dev
  pushUrl: "https://sudoku-push.hanan-zulum.workers.dev"
};
