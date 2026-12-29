#!/usr/bin/env node
/**
 * Seeds finalized business settings, categories, products, blogs, and FAQs
 * into Firebase Firestore (project: perfectprintingwebsite).
 * Usage: node scripts/seed-firestore.mjs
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

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Parse productsData from src/data/product-data.ts
const pdText = fs.readFileSync("src/data/product-data.ts", "utf8");
const pdMatch = pdText.match(/const productsData[\s\S]*?=\s*(\[[\s\S]*?\n\]);/);
const products = eval(pdMatch[1]);

const categories = [
    {
        slug: "boxes-bags",
        name: "Boxes & Bags",
        order: 1,
        seoTitle: "Boxes & Bags Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom laminated paper bags, brown kraft bags, courier flyers, non-woven bags, and takeaway bags printed in Karachi, Pakistan. Request a wholesale quote.",
    },
    {
        slug: "business-stationery",
        name: "Business Stationery",
        order: 2,
        seoTitle: "Business Stationery Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Corporate business stationery printing in Karachi including visiting cards, custom envelopes, compliment slips, and company letterheads. Request a quote.",
    },
    {
        slug: "wrapping-paper",
        name: "Wrapping Paper",
        order: 3,
        seoTitle: "Custom Printed Wrapping Paper in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom printed butterpaper and branded wrapping sheets in Karachi for bakeries, restaurants, boutiques, and retail packaging. Request wholesale rates.",
    },
    {
        slug: "stickers-labels",
        name: "Stickers & Labels",
        order: 4,
        seoTitle: "Custom Stickers & Labels Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom vinyl stickers, logo stickers, woven clothing labels, and printed labels in Karachi, Pakistan. Request custom die-cut sizes and wholesale quotes.",
    },
    {
        slug: "promotional-items",
        name: "Promotional Items",
        order: 5,
        seoTitle: "Corporate Promotional Products in Pakistan | Perfect Printing Solution",
        seoDescription:
            "Custom standees, roll-up banners, branded t-shirts, printed mugs, pens, and corporate notebooks in Karachi, Pakistan. Request bulk corporate quotes.",
    },
    {
        slug: "wedding-essentials",
        name: "Wedding Essentials",
        order: 6,
        seoTitle: "Wedding Stationery Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom wedding invitation cards, wedding menu cards, and thank you cards printed in Karachi with specialty papers and foil finishes. Request a custom quote.",
    },
    {
        slug: "personalized-items",
        name: "Personalized Items",
        order: 7,
        seoTitle: "Personalized Printed Gifts & Hangtags in Pakistan | Perfect Printing Solution",
        seoDescription:
            "Custom keychains, phone cases, printed calendars, and garment hangtags in Karachi, Pakistan. Request custom quantities and branding quotes.",
    },
];

const faqs = [
    {
        id: "collapseOne",
        order: 1,
        question: "What is the minimum order quantity (MOQ) for custom boxes & paper bags in Karachi?",
        answer: "Our starter MOQ is 100 units for custom shopping bags and 250 units for luxury rigid boxes. We also provide bulk wholesale manufacturing tiers for 1,000 to 50,000+ units.",
    },
    {
        id: "collapseTwo",
        order: 2,
        question: "Do you provide free digital 3D mockups before mass printing?",
        answer: "Yes! Our prepress team in New Chali, Karachi provides complimentary 3D digital mockups and exact vector dielines so you can verify branding, sizing, and folds before offset plates are made.",
    },
    {
        id: "collapseThree",
        order: 3,
        question: "What special finishes and laminations do you offer?",
        answer: "We specialize in Matte, Gloss, and Soft-Touch Velvet lamination, Gold/Silver Metallic Foil Stamping, Raised Spot UV, Blind Embossing/Debossing, and custom cotton rope or ribbon handles.",
    },
    {
        id: "collapseFour",
        order: 4,
        question: "What is your standard production turnaround and delivery coverage?",
        answer: "Standard offset manufacturing takes 3 to 5 business days after mockup approval (with 48-hour express rush options available). We offer same-day dispatch in Karachi and nationwide cargo across Lahore, Islamabad, Faisalabad, and Multan.",
    },
    {
        id: "collapseFive",
        order: 5,
        question: "Are your butterpaper and food takeaway bags food-grade certified?",
        answer: "Yes, our printed butterpaper wraps, burger wraps, and kraft takeaway bags use 100% food-grade greaseproof paper and soy-based food-safe inks suitable for restaurants, bakeries, and cafes.",
    },
];

async function main() {
    console.log("Seeding Firestore for project:", firebaseConfig.projectId);

    // 1. Business settings
    await setDoc(doc(db, "settings", "business"), {
        name: "Perfect Printing Solution",
        url: "https://www.perfectprintingsolution.com",
        phone: "+92 307 2920710",
        whatsapp: "923072920710",
        email: "info@perfectprintingsolution.com",
        address: "Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi",
        cloudinaryCloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "o5nfnkof",
        gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "G-239VWYVG46",
        updatedAt: serverTimestamp(),
    });
    console.log("✓ settings/business");

    // 2. Categories
    for (const cat of categories) {
        await setDoc(doc(db, "categories", cat.slug), {
            ...cat,
            updatedAt: serverTimestamp(),
        });
    }
    console.log(`✓ categories (${categories.length})`);

    // 3. Products
    for (const prod of products) {
        await setDoc(doc(db, "products", prod.slug), {
            ...prod,
            updatedAt: serverTimestamp(),
        });
    }
    console.log(`✓ products (${products.length})`);

    // 4. FAQs
    for (const faq of faqs) {
        await setDoc(doc(db, "faqs", faq.id), {
            ...faq,
            updatedAt: serverTimestamp(),
        });
    }
    console.log(`✓ faqs (${faqs.length})`);

    console.log("\nFirestore seed complete!");
    process.exit(0);
}

main().catch((err) => {
    console.error("Firestore seed failed:", err.code || err.message || err);
    process.exit(1);
});
