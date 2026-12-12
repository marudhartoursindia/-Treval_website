import { NextResponse } from "next/server";
import { invalidateSheetsCache } from "@/lib/api";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const apiEndpoint = searchParams.get("endpoint") || process.env.NEXT_PUBLIC_GOOGLE_SHEET_API;
  
  if (!apiEndpoint) {
    return NextResponse.json({ error: "Google Sheets API URL is not configured." }, { status: 400 });
  }
  try {
    const res = await fetch(apiEndpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      return NextResponse.json({ error: `Failed to fetch from Google Sheets API: ${res.statusText}` }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to connect to Google Sheets API";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const apiEndpoint = searchParams.get("endpoint") || process.env.NEXT_PUBLIC_GOOGLE_SHEET_API;

  if (!apiEndpoint) {
    return NextResponse.json({ error: "Google Sheets API URL is not configured." }, { status: 400 });
  }
  try {
    const body = await request.json();
    
    // Call Google Sheets Apps Script Web App from Next.js server (bypassing CORS)
    const res = await fetch(apiEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(body),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    
    const text = await res.text();
    
    try {
      const json = JSON.parse(text);
      invalidateSheetsCache();
      return NextResponse.json(json);
    } catch {
      // If it's not JSON, return it as a structured error so the client can display it
      return NextResponse.json({ error: "Non-JSON response from Google Script", details: text.substring(0, 500) }, { status: 500 });
    }
  } catch (error: unknown) {
    console.error("Proxy error:", error);
    const message = error instanceof Error ? error.message : "Failed to process request on server";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
