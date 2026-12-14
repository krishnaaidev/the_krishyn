# Deployment & Firebase Setup Guide — THE KRISHYN

## 1. Firebase Console Setup

1. Create a new project in the [Firebase Console](https://console.firebase.google.com/).
2. **Authentication:**
   - Enable **Email/Password** sign-in provider.
   - Manually create your admin user in **Authentication > Users** (public registration is intentionally disabled).
3. **Cloud Firestore:**
   - Create a Firestore database in production mode.
   - Add your admin user's UID to the `adminUsers` collection:
     - Document ID: `<YOUR_ADMIN_UID>`
     - Fields: `{ "uid": "<YOUR_ADMIN_UID>", "role": "super_admin", "active": true }`
   - Optionally set custom claims (`{ admin: true }`) via Firebase Admin SDK.
4. **Firebase Storage:**
   - Enable Firebase Storage.
5. **Firebase App Check (Recommended):**
   - Register your web app with **reCAPTCHA v3** and set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`.
6. **Service Account (Server-Side Admin SDK):**
   - Go to **Project Settings > Service Accounts > Generate new private key**.
   - Populate `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` in `.env.local` and Vercel Environment Variables.

### Deploy Security Rules & Indexes

```bash
npm install -g firebase-tools
firebase login
firebase use <YOUR_PROJECT_ID>
firebase deploy --only firestore:rules,firestore:indexes,storage
```

---

## 2. Resend Email Setup

1. Create an account at [Resend](https://resend.com/) and verify your domain.
2. Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `AGENCY_NOTIFICATION_EMAIL` to `.env.local` and Vercel.
3. Never prefix `RESEND_API_KEY` or `FIREBASE_PRIVATE_KEY` with `NEXT_PUBLIC_`.

---

## 3. GitHub Setup

```bash
git init
git add .
git commit -m "Initial build of THE KRISHYN studio website"
git branch -M main
git remote add origin https://github.com/<your-username>/the-krishyn.git
git push -u origin main
```

---

## 4. Vercel Deployment

1. Import your GitHub repository in [Vercel](https://vercel.com/).
2. Add all variables from `.env.example` under **Project Settings > Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://thekrishyn.com`).
4. Deploy. Every push to `main` will trigger an automatic production build.
