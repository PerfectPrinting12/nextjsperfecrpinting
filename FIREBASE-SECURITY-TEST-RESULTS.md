# Firebase Security Test Results (`FIREBASE-SECURITY-TEST-RESULTS.md`)

**Date:** 13 December 2026  
**Firebase Project ID:** `perfectprintingwebsite`  
**Security Files Created:** `firestore.rules`, `firestore.indexes.json`, `firebase.json`, `tests/firestore-rules.test.mjs`

---

## 1. Repository-Level Security Controls Implemented
1. **Deny-by-Default `firestore.rules`:**
   - Public `read` allowed ONLY on `products/{slug}`, `categories/{slug}`, `faqs/{faqId}`, `settings/business`, and `blogs/{slug}` **where `resource.data.status == 'published'`**.
   - Drafts, approved/scheduled blogs, `inquiries`, `seo_topics`, `seo_settings`, `seo_logs`, `seo_locks`, and `ai_visibility_checks` are strictly restricted to `isAdmin()` (`request.auth.token.admin == true` or allowlisted admin email).
   - Fallback `match /{document=**} { allow read, write: if false; }`.
2. **Server-Side Inquiry API (`POST /api/inquiries`):**
   - `ContactMeForm.tsx` and `ShopDetailsAreaMain.tsx` now submit to `POST /api/inquiries` with server-side field length/type validation, honeypot spam field (`website_hp`), and IP sliding-window rate limiting (`10 req/min`).
3. **Admin API & Upload Protection:**
   - `/api/seo/draft`, `/api/seo/workflow`, `/api/seo/gsc`, and `/api/cloudinary/upload` require valid Firebase Admin ID tokens (`401` unauthenticated) and IP rate limiting.
   - `/api/seo/cron/publish` requires `CRON_SECRET`.

---

## 2. Test Execution Results

| Test | Status | Observed Evidence |
| :--- | :--- | :--- |
| **Admin API Unauthenticated Access (`/api/seo/*`, `/api/cloudinary/upload`)** | **PASS** | All protected endpoints return HTTP `401` without Bearer token; `/api/seo/gsc` returns `200` with valid admin Firebase ID token. |
| **Client Bundle Secret Scan (`.next/static`)** | **PASS** | `0` occurrences of `CLOUDINARY_API_SECRET` across `42` static JS/CSS files. |
| **Firebase Emulator Rules Suite (`tests/firestore-rules.test.mjs`)** | **NOT VERIFIED** | `firebase-tools@15.15.0` requires Java `>= 21`, while local machine has `OpenJDK 17.0.16`. Suite is written and ready to run once JDK 21+ is installed. |
| **Live Production Firestore Probe (`perfectprintingwebsite`)** | **FAIL (Pending Manual Rules Deploy)** | Live probe confirmed **`UNAUTH_FIRESTORE_WRITE: ALLOWED`** because live Firebase Console rules are still in test mode. Rules have NOT been deployed automatically per safety policy (`do not deploy rules without authorization`). |

---

## 3. Required Manual Step Before Launch
1. Confirm project identity (`perfectprintingwebsite`) and deploy rules:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes --project perfectprintingwebsite
   ```
2. Re-run unauthenticated write probe against `perfectprintingwebsite` to confirm `PERMISSION_DENIED`.
