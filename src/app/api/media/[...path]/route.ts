import path from "path";
import { createReadStream } from "fs";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import { resolveMediaFile, fetchMediaFromGitHub } from "@/lib/mediaStorage";
import { MIME_BY_EXT } from "@/lib/mediaUtils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ path: string[] }>;
}

export async function GET(request: Request, context: RouteContext) {
  const { path: segments } = await context.params;
  const rangeHeader = request.headers.get("range");
  const media = await resolveMediaFile(segments);

  if (!media) {
    const ghRes = await fetchMediaFromGitHub(segments, rangeHeader);
    if (!ghRes) {
      return NextResponse.json({ error: "Media file not found" }, { status: 404 });
    }

    const lastSeg = segments[segments.length - 1] || "";
    const ext = path.extname(lastSeg).toLowerCase();
    const fallbackMime = MIME_BY_EXT[ext] || ghRes.headers.get("content-type") || "application/octet-stream";

    const headers: Record<string, string> = {
      "Content-Type": fallbackMime,
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    };

    const contentLength = ghRes.headers.get("content-length");
    if (contentLength) headers["Content-Length"] = contentLength;
    const contentRange = ghRes.headers.get("content-range");
    if (contentRange) headers["Content-Range"] = contentRange;

    return new NextResponse(ghRes.body, {
      status: ghRes.status,
      headers,
    });
  }

  const { filePath, contentType, size } = media;

  const baseHeaders: Record<string, string> = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  if (rangeHeader) {
    const match = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${size}` },
      });
    }

    const start = match[1] ? parseInt(match[1], 10) : 0;
    const end = match[2] ? Math.min(parseInt(match[2], 10), size - 1) : size - 1;

    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= size) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${size}` },
      });
    }

    const chunkSize = end - start + 1;
    const nodeStream = createReadStream(filePath, { start, end });
    const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        ...baseHeaders,
        "Content-Range": `bytes ${start}-${end}/${size}`,
        "Content-Length": String(chunkSize),
      },
    });
  }

  const nodeStream = createReadStream(filePath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      ...baseHeaders,
      "Content-Length": String(size),
    },
  });
}
