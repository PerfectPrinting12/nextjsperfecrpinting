# Production Environment & Release Checklist (`PRODUCTION-ENVIRONMENT-CHECKLIST.md`)

**Target Production Origin:** `https://www.perfectprintingsolution.com`

---

## 1. Required Hosting Environment Variables

| Variable | Visibility | Status / Action |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Public | Copy from `.env.local` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Public | `perfectprintingwebsite.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Public | `perfectprintingwebsite` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Public | `perfectprintingwebsite.firebasestorage.app` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Public | `154217694512` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Public | `1:154217694512:web:b25c4304619df6b379f4f5` |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | Public | `G-239VWYVG46` |
| `NEXT_PUBLIC_GA_ID` | Public | `G-239VWYVG46` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Public | `o5nfnkof` |
| `CLOUDINARY_API_KEY` | **Server-Only Secret** | Copy from `.env.local` |
| `CLOUDINARY_API_SECRET` | **Server-Only Secret** | **Rotate in Cloudinary Dashboard** after launch |
| `CRON_SECRET` | **Server-Only Secret** | Generate random 32+ char string for `POST /api/seo/cron/publish` |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | **Server-Only Secret** | Optional: required for live `/api/seo/gsc` data |
| `GSC_SITE_URL` | **Server-Only** | Optional: `sc-domain:perfectprintingsolution.com` |
| `GEMINI_API_KEY` | **Server-Only Secret** | Optional: only if LLM drafting beyond verified template is desired |

---

## 2. Hosting, DNS & Edge Checklist
- [ ] Enforce single-hop `301`/`308` redirect from `http://` and `perfectprintingsolution.com` (non-www) to `https://www.perfectprintingsolution.com/`.
- [ ] Ensure staging/preview deployments use password/auth protection (and never share production canonicals).
- [ ] Confirm production deployment has NO `X-Robots-Tag: noindex` header.
- [ ] Configure daily scheduled cron calling `POST https://www.perfectprintingsolution.com/api/seo/cron/publish` with header `Authorization: Bearer <CRON_SECRET>`.
- [ ] Deploy `firestore.rules` and `firestore.indexes.json` to `perfectprintingwebsite`.
- [ ] Submit `https://www.perfectprintingsolution.com/sitemap.xml` in Google Search Console (do NOT use Change of Address since domain is unchanged).
