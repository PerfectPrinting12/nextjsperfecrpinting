#!/usr/bin/env node
/**
 * Seeds all 48 topics from docs/seo/PPS-48-Blog-Content-Queue.json
 * and default publishing caps into Firestore (seo_topics, seo_settings/config).
 * Usage: node scripts/seed-seo-queue.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";

function loadEnvLocal() {
    const envPath = path.resolve(process.cwd(), ".env.local");
    if (!fs.existsSync(envPath)) return;
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
        const m = line.match(/^([^#=]+)=(.*)$/);
        if (m) process.env[m[1].trim()] = m[2].trim();
    }
}

loadEnvLocal();

const app = initializeApp({
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
});

const db = getFirestore(app);
const queue = JSON.parse(fs.readFileSync("docs/seo/PPS-48-Blog-Content-Queue.json", "utf8"));

async function main() {
    console.log("Seeding 48-topic editorial queue...");

    await setDoc(
        doc(db, "seo_settings", "config"),
        {
            month1Cap: 12,
            month2Cap: 16,
            month3Cap: 20,
            maxDailyDrafts: 10,
            maxDailyPublish: 2,
            autoPublishUnapproved: false,
            updatedAt: serverTimestamp(),
        },
        { merge: true }
    );

    for (const topic of queue.topics) {
        await setDoc(
            doc(db, "seo_topics", topic.id),
            {
                ...topic,
                updatedAt: serverTimestamp(),
            },
            { merge: true }
        );
    }

    console.log(`✓ Seeded ${queue.topics.length} topics into seo_topics + seo_settings/config`);
    process.exit(0);
}

main().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
});
