# Baobei Panda — Google Login & Cloud Save

## What this update adds
- Google sign-in using Firebase Authentication.
- A separate Firestore progress document for each Google account.
- Local progress is namespaced by Firebase UID, so accounts on the same browser do not overwrite each other.
- First sign-in imports the current guest progress if that Google account has no cloud save yet.
- The same account can restore progress on another device after signing in.
- Four new adventure scenes are included for Airport, Food, Neighborhood, and Hotel.

## Important security note
The OAuth JSON file supplied with the project contained a Google OAuth `client_secret`. Treat it as exposed:
1. Open Google Cloud Console → APIs & Services → Credentials.
2. Delete/revoke the exposed OAuth client secret (or delete that OAuth client).
3. Create a fresh OAuth Web client if needed.
4. Never copy the OAuth `client_secret` into `index.html`, `firebase-config.js`, or any browser JavaScript.
5. Do not upload the original JSON file to the website hosting.

Firebase's web config below is designed to be public; Firestore Security Rules enforce per-user access.

## One-time Firebase setup
1. Open https://console.firebase.google.com/ and create a Firebase project (or add Firebase to the Google Cloud project you intend to use).
2. In Project settings → General → Your apps, add a Web app and copy its Firebase config.
3. Replace the four placeholders in `firebase-config.js`:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `appId`
4. In Authentication → Sign-in method, enable **Google**.
5. In Authentication → Settings → Authorized domains, add `localhost` and your deployed website domain.
6. In Firestore Database, create a database.
7. In Firestore → Rules, publish the contents of `firestore.rules`.
8. In Google Cloud Console → APIs & Services → Credentials, configure the OAuth Web client used by Firebase:
   - Authorized JavaScript origins: `http://localhost:3000` and your production origin.
   - Authorized redirect URI: `https://YOUR_FIREBASE_PROJECT_ID.firebaseapp.com/__/auth/handler`
   - If Firebase's Google provider page shows a different handler domain, use the exact redirect URI shown there.
9. In Firebase Authentication → Google provider settings, use the Web SDK client credentials for that same OAuth client if Firebase asks for them.

## Run locally
From this folder, run a local web server (do not open the HTML as `file://`):
```bash
python -m http.server 3000
```
Then open http://localhost:3000.

The Google sign-in button remains visible before configuration. Until `firebase-config.js` is filled and Google Auth + Firestore are enabled, guest progress is stored only in that browser.

## Data model
- `users/{uid}` — display name, email, photo URL, last login timestamp.
- `users/{uid}/appData/progress` — the learner's progress state (XP, streak, mastered vocabulary, game records, lesson selection, and adventure mission progress).

## Notes
- This is a client-side Firebase integration. Do not add admin/service-account keys to the frontend.
- Firebase API keys are identifiers, not authorization. Keep the Firestore rules above enabled; never use public read/write rules.
