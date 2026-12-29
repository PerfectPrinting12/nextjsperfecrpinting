#!/usr/bin/env node
/**
 * Firestore Security Rules Verification Suite (for Firebase Emulator on 127.0.0.1:8080)
 * Run: firebase emulators:exec --only firestore "node tests/firestore-rules.test.mjs"
 */

import assert from "node:assert/strict";

const EMU_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "perfectprintingwebsite";
const BASE = `http://${EMU_HOST}/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

function makeFakeJwt(payload) {
    const h = Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url");
    const p = Buffer.from(JSON.stringify(payload)).toString("base64url");
    return `${h}.${p}.`;
}

const unauthHeaders = {};
const regularUserHeaders = {
    Authorization: `Bearer ${makeFakeJwt({ sub: "user-123", user_id: "user-123", email: "user@example.com" })}`,
};
const adminHeaders = {
    Authorization: `Bearer ${makeFakeJwt({ sub: "admin-1", user_id: "admin-1", email: "admin@perfectprintingsolution.com", admin: true })}`,
};

async function req(method, docPath, headers, body) {
    const res = await fetch(`${BASE}/${docPath}`, {
        method,
        headers: { "Content-Type": "application/json", ...headers },
        body: body ? JSON.stringify(body) : undefined,
    });
    return res.status;
}

async function run() {
    // Seed as admin
    assert.equal(await req("PATCH", "products/test-bag", adminHeaders, { fields: { title: { stringValue: "Test Bag" } } }), 200);
    assert.equal(await req("PATCH", "blogs/pub-post", adminHeaders, { fields: { status: { stringValue: "published" }, title: { stringValue: "Pub" } } }), 200);
    assert.equal(await req("PATCH", "blogs/draft-post", adminHeaders, { fields: { status: { stringValue: "draft" }, title: { stringValue: "Draft" } } }), 200);
    assert.equal(await req("PATCH", "seo_topics/pps-test", adminHeaders, { fields: { status: { stringValue: "planned" } } }), 200);

    // Public reads
    assert.equal(await req("GET", "products/test-bag", unauthHeaders), 200, "Public should read products");
    assert.equal(await req("GET", "blogs/pub-post", unauthHeaders), 200, "Public should read published blogs");
    assert.equal(await req("GET", "blogs/draft-post", unauthHeaders), 403, "Public must NOT read draft blogs");
    assert.equal(await req("GET", "seo_topics/pps-test", unauthHeaders), 403, "Public must NOT read seo_topics");

    // Ordinary authenticated user must NOT write products, blogs, or read seo_topics
    assert.equal(await req("PATCH", "products/test-bag", regularUserHeaders, { fields: { title: { stringValue: "Hacked" } } }), 403);
    assert.equal(await req("GET", "blogs/draft-post", regularUserHeaders), 403);
    assert.equal(await req("GET", "seo_topics/pps-test", regularUserHeaders), 403);

    // Unauthenticated write to products/blogs/seo_topics must be denied
    assert.equal(await req("PATCH", "products/test-bag", unauthHeaders, { fields: { title: { stringValue: "Hacked" } } }), 403);
    assert.equal(await req("PATCH", "seo_topics/pps-test", unauthHeaders, { fields: { status: { stringValue: "published" } } }), 403);

    // Admin can read drafts and write seo_topics
    assert.equal(await req("GET", "blogs/draft-post", adminHeaders), 200);
    assert.equal(await req("GET", "seo_topics/pps-test", adminHeaders), 200);

    console.log("All Firestore Emulator security rules assertions PASSED.");
}

run().catch((err) => {
    console.error("Rules test failed:", err);
    process.exit(1);
});
