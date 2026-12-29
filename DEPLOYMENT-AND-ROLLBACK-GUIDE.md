# Deployment, Backup & Rollback Guide (`DEPLOYMENT-AND-ROLLBACK-GUIDE.md`)

---

## 1. Pre-Deployment Backup Procedure
1. **Existing Live Site Backup:** Export current hosting files, DNS records, and `robots.txt` / `sitemap.xml` snapshot before switching production traffic.
2. **Firestore Backup (Before Rules Deploy or Bulk Edits):**
   ```bash
   gcloud firestore export gs://perfectprintingwebsite.firebasestorage.app/backups/$(date +%Y-%m-%d) --project=perfectprintingwebsite
   ```
   *(Or trigger an export from Google Cloud Console → Firestore → Import/Export.)*

---

## 2. Authorized Production Deployment Sequence
1. Confirm `npm run lint`, `npx tsc --noEmit`, and `npm run build` all pass with exit code `0`.
2. Deploy Firestore rules & indexes (only after verifying project `perfectprintingwebsite`):
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes --project perfectprintingwebsite
   ```
3. Set all environment variables from `PRODUCTION-ENVIRONMENT-CHECKLIST.md` in hosting.
4. Deploy the Next.js build (`npm run start` or Vercel production deploy).
5. Run post-deployment smoke test:
   ```bash
   node scripts/seo-audit.mjs https://www.perfectprintingsolution.com
   ```

---

## 3. Rollback Procedure
- **Application Rollback:** Instantly promote the previous hosting deployment (e.g., Vercel Instant Rollback or previous container tag) if critical 5xx, canonical, or redirect regressions occur.
- **Firestore Rules Rollback:** Re-deploy previous `firestore.rules` revision from Firebase Console → Firestore → Rules → Version History.
- **Blog Article Rollback:** Use `/admin/seo` → `Unpublish` or `Rollback` action (immediately calls `revalidateTag("published-blogs")` and `revalidatePath`).
