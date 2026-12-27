// Netlify Function: persistent site configuration for the admin panel.
// Stores editable config (name, profile image, bio, socials, etc.) in a Netlify Blob.
// Falls back to the bundled public/config.json when no blob exists.

import { getStore } from "@netlify/blobs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const STORE_NAME = "portfolio-config";
const KEY = "site";

// Change this after deploy (Netlify → Site settings → Environment variables → ADMIN_TOKEN).
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "change-me-please";

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extra },
  });
}

async function defaultConfig() {
  try {
    const file = join(process.cwd(), "public", "config.json");
    const raw = await readFile(file, "utf8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default async (req, context) => {
  const store = getStore({ name: STORE_NAME });

  if (req.method === "GET") {
    let data = null;
    try {
      data = await store.get(KEY, { type: "json" });
    } catch {
      data = null;
    }
    if (!data) data = await defaultConfig();
    return json(data);
  }

  if (req.method === "POST") {
    const auth = req.headers.get("authorization") || "";
    const token = auth.replace(/^Bearer\s+/i, "").trim();
    if (!token || token !== ADMIN_TOKEN) {
      return json({ error: "Unauthorized" }, 401);
    }
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    if (typeof body !== "object" || body === null) {
      return json({ error: "Invalid payload" }, 400);
    }
    body.updatedAt = new Date().toISOString();
    await store.set(KEY, JSON.stringify(body), { metadata: { updated: body.updatedAt } });
    return json({ ok: true, updatedAt: body.updatedAt });
  }

  return json({ error: "Method not allowed" }, 405);
};
