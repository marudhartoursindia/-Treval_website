#!/usr/bin/env node
/**
 * Migrates all Vercel Blob (`*.vercel-storage.com`) media URLs stored in Google Sheets
 * to local Node.js disk storage (`./uploads/images` or `./uploads/videos`) and updates
 * the corresponding Google Sheet records to `/api/media/...` URLs.
 *
 * Usage:
 *   node scripts/migrate-blob-media.mjs --dry-run   # Preview only (no writes)
 *   node scripts/migrate-blob-media.mjs             # Download files & update Google Sheets
 */

import fs from "fs";
import fsp from "fs/promises";
import path from "path";

const SECRET_TOKEN = process.env.ADMIN_SECRET_TOKEN || "MarudharToursSecureToken2026";
const DRY_RUN = process.argv.includes("--dry-run");

const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogg"]);
const EXT_BY_MIME = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/pjpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "image/gif": ".gif",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
  "video/x-m4v": ".m4v",
  "video/ogg": ".ogg",
};

function loadEnvFile() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function getUploadRoot() {
  const customDir = process.env.MEDIA_UPLOAD_DIR?.trim();
  return customDir ? path.resolve(customDir) : path.join(process.cwd(), "public", "uploads");
}

function sanitizeBaseName(urlStr) {
  try {
    const u = new URL(urlStr);
    const decoded = decodeURIComponent(path.basename(u.pathname));
    const ext = path.extname(decoded);
    const base = path.basename(decoded, ext);
    const cleaned = base
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50);
    return cleaned || "media";
  } catch {
    return "media";
  }
}

function pickExtension(urlStr, contentType) {
  const mime = (contentType || "").split(";")[0].trim().toLowerCase();
  if (EXT_BY_MIME[mime]) return EXT_BY_MIME[mime];

  try {
    const u = new URL(urlStr);
    const ext = path.extname(u.pathname).toLowerCase();
    if (ext === ".jfif") return ".jpg";
    if ([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".mp4", ".webm", ".mov", ".m4v", ".ogg"].includes(ext)) {
      return ext;
    }
  } catch {
    // ignore
  }
  return ".jpg";
}

const BLOB_URL_REGEX = /https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[^\s"'<>\\),]+/gi;

function collectBlobUrls(value, found = new Set()) {
  if (typeof value === "string") {
    const matches = value.match(BLOB_URL_REGEX);
    if (matches) {
      for (const m of matches) found.add(m);
    }
  } else if (Array.isArray(value)) {
    for (const item of value) collectBlobUrls(item, found);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectBlobUrls(v, found);
  }
  return found;
}

function replaceUrlsDeep(value, urlMap) {
  let changed = false;

  if (typeof value === "string") {
    let updated = value;
    for (const [oldUrl, newUrl] of urlMap.entries()) {
      if (updated.includes(oldUrl)) {
        updated = updated.split(oldUrl).join(newUrl);
        changed = true;
      }
    }
    return { value: updated, changed };
  }

  if (Array.isArray(value)) {
    const nextArr = value.map((item) => {
      const res = replaceUrlsDeep(item, urlMap);
      if (res.changed) changed = true;
      return res.value;
    });
    return { value: nextArr, changed };
  }

  if (value && typeof value === "object") {
    const nextObj = {};
    for (const [k, v] of Object.entries(value)) {
      const res = replaceUrlsDeep(v, urlMap);
      if (res.changed) changed = true;
      nextObj[k] = res.value;
    }
    return { value: nextObj, changed };
  }

  return { value, changed: false };
}

async function downloadAndSaveBlob(url, index) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  const contentType = res.headers.get("content-type") || "";
  const ext = pickExtension(url, contentType);
  const folder = VIDEO_EXTS.has(ext) ? "videos" : "images";
  const base = sanitizeBaseName(url);
  const filename = `${Date.now()}-${index}-${base}${ext}`;

  const targetDir = path.join(getUploadRoot(), folder);
  await fsp.mkdir(targetDir, { recursive: true });
  const targetPath = path.join(targetDir, filename);

  const buffer = Buffer.from(await res.arrayBuffer());
  await fsp.writeFile(targetPath, buffer);

  return `/api/media/${folder}/${filename}`;
}

async function main() {
  loadEnvFile();
  const sheetApiUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEET_API?.trim();

  if (!sheetApiUrl) {
    console.error("ERROR: NEXT_PUBLIC_GOOGLE_SHEET_API is not set in .env");
    process.exit(1);
  }

  console.log(DRY_RUN ? "[DRY RUN] Scanning Google Sheets..." : "Fetching Google Sheets data...");
  const sheetRes = await fetch(sheetApiUrl, { cache: "no-store" });
  if (!sheetRes.ok) {
    throw new Error(`Failed to fetch Google Sheets: HTTP ${sheetRes.status}`);
  }
  const data = await sheetRes.json();

  const sheetNames = Object.keys(data).filter((k) => Array.isArray(data[k]));
  const allBlobUrls = new Set();

  for (const sheet of sheetNames) {
    for (const row of data[sheet]) {
      collectBlobUrls(row, allBlobUrls);
    }
  }

  console.log(`Found ${allBlobUrls.size} unique Vercel Blob URL(s) across sheets: ${sheetNames.join(", ")}`);

  if (allBlobUrls.size === 0) {
    console.log("Nothing to migrate.");
    return;
  }

  for (const url of allBlobUrls) {
    console.log(`  - ${url}`);
  }

  if (DRY_RUN) {
    console.log("\nDry run complete. Run `npm run migrate:media` to download files & update Google Sheets.");
    return;
  }

  const urlMap = new Map();
  let idx = 0;
  for (const oldUrl of allBlobUrls) {
    idx += 1;
    console.log(`[${idx}/${allBlobUrls.size}] Downloading ${oldUrl}...`);
    const newUrl = await downloadAndSaveBlob(oldUrl, idx);
    urlMap.set(oldUrl, newUrl);
    console.log(`   -> Saved as ${newUrl}`);
  }

  let updatedRows = 0;
  for (const sheet of sheetNames) {
    for (const row of data[sheet]) {
      const { value: updatedRow, changed } = replaceUrlsDeep(row, urlMap);
      if (!changed) continue;

      console.log(`Updating ${sheet} ID ${row.id}...`);
      const postRes = await fetch(sheetApiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          token: SECRET_TOKEN,
          action: "update",
          sheet,
          data: updatedRow,
        }),
        redirect: "follow",
      });
      const postText = await postRes.text();
      let postJson;
      try {
        postJson = JSON.parse(postText);
      } catch {
        throw new Error(`Unexpected response updating ${sheet} ID ${row.id}: ${postText.slice(0, 200)}`);
      }
      if (postJson.error || postJson.success === false) {
        throw new Error(`Failed updating ${sheet} ID ${row.id}: ${postJson.error || postText}`);
      }
      updatedRows += 1;
    }
  }

  console.log(`\nMigration complete! Downloaded ${urlMap.size} file(s) and updated ${updatedRows} Google Sheet row(s).`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
