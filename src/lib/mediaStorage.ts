import path from "path";
import { mkdir, writeFile, stat } from "fs/promises";
import { IMAGE_EXTENSIONS, VIDEO_EXTENSIONS, MIME_BY_EXT } from "./mediaUtils";

const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB (safe for GitHub Contents API)

const EXT_FROM_MIME: Record<string, string> = {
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

export function getGitHubMediaConfig() {
  const token = (process.env.GITHUB_MEDIA_TOKEN || process.env.GITHUB_TOKEN || "").trim();
  const owner = (process.env.GITHUB_MEDIA_OWNER || "marudhartoursindia").trim();
  const repo = (process.env.GITHUB_MEDIA_REPO || "-Treval_website").trim();
  const branch = (process.env.GITHUB_MEDIA_BRANCH || "master").trim();
  return { token, owner, repo, branch };
}

/**
 * Optional custom disk directory (`MEDIA_UPLOAD_DIR`), otherwise `./uploads`.
 * Primary repo-tracked storage lives inside `./public/uploads`.
 */
export function getMediaUploadRoot(): string {
  const customDir = process.env.MEDIA_UPLOAD_DIR?.trim();
  if (customDir) {
    return path.resolve(customDir);
  }
  return path.join(process.cwd(), "uploads");
}

export function getRepoPublicUploadsRoot(): string {
  return path.join(process.cwd(), "public", "uploads");
}

function sanitizeBaseName(fileName: string): string {
  const ext = path.extname(fileName);
  const base = path.basename(fileName, ext);
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return cleaned || "media";
}

async function commitFileToGitHub(params: {
  repoRelativePath: string;
  buffer: Buffer;
  commitMessage: string;
}): Promise<boolean> {
  const { token, owner, repo, branch } = getGitHubMediaConfig();
  if (!token) return false;

  const encodedPath = params.repoRelativePath
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");

  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;

  const res = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "Marudhar-Tours-CMS",
    },
    body: JSON.stringify({
      message: params.commitMessage,
      content: params.buffer.toString("base64"),
      branch,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`GitHub upload failed (${res.status}): ${errText.slice(0, 300)}`);
  }

  return true;
}

export async function saveUploadedMedia(file: File): Promise<{
  url: string;
  mediaType: "image" | "video";
  size: number;
  filename: string;
  githubSynced: boolean;
}> {
  const rawExt = path.extname(file.name || "").toLowerCase();
  const normalizedRawExt = rawExt === ".jfif" ? ".jpg" : rawExt;
  const mime = (file.type || "").toLowerCase();
  const ext =
    normalizedRawExt && MIME_BY_EXT[normalizedRawExt]
      ? normalizedRawExt
      : EXT_FROM_MIME[mime] || "";

  const isImage = IMAGE_EXTENSIONS.has(ext) || (!ext && mime.startsWith("image/"));
  const isVideo = VIDEO_EXTENSIONS.has(ext) || (!ext && mime.startsWith("video/"));

  if (!ext || (!isImage && !isVideo)) {
    throw new Error(
      "Unsupported file format. Allowed images: JPG, PNG, WEBP, AVIF, GIF. Allowed videos: MP4, WEBM, MOV, M4V, OGG."
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    throw new Error(
      "File size must be 20 MB or smaller for automatic GitHub code storage."
    );
  }

  const mediaType: "image" | "video" = isVideo ? "video" : "image";
  const folder = mediaType === "video" ? "videos" : "images";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeBaseName(file.name)}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  let localSaved = false;
  try {
    const targetDir = path.join(getRepoPublicUploadsRoot(), folder);
    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, safeName), buffer);
    localSaved = true;
  } catch {
    // Serverless hosts (e.g. Vercel) have a read-only filesystem — fall back to GitHub commit below
  }

  let githubSynced = false;
  const { token } = getGitHubMediaConfig();
  if (token) {
    githubSynced = await commitFileToGitHub({
      repoRelativePath: `public/uploads/${folder}/${safeName}`,
      buffer,
      commitMessage: `chore(media): upload ${folder}/${safeName} from admin`,
    });
  } else if (!localSaved) {
    throw new Error(
      "Server filesystem is read-only and GITHUB_MEDIA_TOKEN is not configured in .env."
    );
  }

  return {
    url: `/api/media/${folder}/${safeName}`,
    mediaType,
    size: buffer.length,
    filename: safeName,
    githubSynced,
  };
}

/**
 * Safely resolves a requested relative media path inside `public/uploads` or `uploads/`
 * on disk, preventing directory traversal.
 */
export async function resolveMediaFile(
  segments: string[]
): Promise<{ filePath: string; contentType: string; size: number } | null> {
  if (!segments || segments.length === 0) return null;

  for (const seg of segments) {
    if (!seg || seg === "." || seg === ".." || seg.includes("/") || seg.includes("\\")) {
      return null;
    }
  }

  const candidateRoots = [
    getRepoPublicUploadsRoot(),
    getMediaUploadRoot(),
  ];

  for (const root of candidateRoots) {
    const resolvedRoot = path.resolve(root);
    const resolvedTarget = path.resolve(resolvedRoot, ...segments);

    if (
      resolvedTarget !== resolvedRoot &&
      !resolvedTarget.startsWith(resolvedRoot + path.sep)
    ) {
      continue;
    }

    try {
      const info = await stat(resolvedTarget);
      if (info.isFile()) {
        const ext = path.extname(resolvedTarget).toLowerCase();
        const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
        return {
          filePath: resolvedTarget,
          contentType,
          size: info.size,
        };
      }
    } catch {
      // Check next fallback directory
    }
  }

  return null;
}

/**
 * Fetches a media file directly from GitHub (`raw.githubusercontent.com`) when it is not yet
 * present on the local disk (e.g., immediately after an admin upload before a rebuild finishes).
 */
export async function fetchMediaFromGitHub(
  segments: string[],
  rangeHeader: string | null
): Promise<Response | null> {
  if (!segments || segments.length === 0) return null;
  for (const seg of segments) {
    if (!seg || seg === "." || seg === ".." || seg.includes("/") || seg.includes("\\")) {
      return null;
    }
  }

  const { token, owner, repo, branch } = getGitHubMediaConfig();
  const joined = segments.map((s) => encodeURIComponent(s)).join("/");
  const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/public/uploads/${joined}`;

  const headers: Record<string, string> = {
    "User-Agent": "Marudhar-Tours-CMS",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (rangeHeader) {
    headers.Range = rangeHeader;
  }

  const res = await fetch(rawUrl, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok && res.status !== 206) {
    return null;
  }
  return res;
}
