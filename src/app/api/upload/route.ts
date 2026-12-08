import { NextResponse } from "next/server";
import { saveUploadedMedia } from "@/lib/mediaStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const saved = await saveUploadedMedia(file);

    return NextResponse.json({
      url: saved.url,
      mediaType: saved.mediaType,
      size: saved.size,
      filename: saved.filename,
      githubSynced: saved.githubSynced,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to upload file";
    console.error("Upload handler error:", error);
    const status =
      message.startsWith("Unsupported") ||
      message.includes("must be 20 MB") ||
      message.includes("GITHUB_MEDIA_TOKEN")
        ? 400
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
