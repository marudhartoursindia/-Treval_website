import { NextResponse } from "next/server";
import { getDestinations, getTravelPackages } from "@/lib/api";
import { buildSearchIndex } from "@/lib/searchLocations";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Returns the live merged search index (Admin/CMS destinations + packages + manual pages).
 * Ensures any page added via `/admin` (e.g. a new destination or package) is immediately
 * searchable across all pages without requiring a rebuild or manual code edit.
 */
export async function GET() {
  try {
    const [destinations, packages] = await Promise.all([
      getDestinations(),
      getTravelPackages(),
    ]);
    const items = buildSearchIndex(destinations, packages);
    return NextResponse.json(
      { items },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Failed to build live search index:", error);
    const items = buildSearchIndex([], []);
    return NextResponse.json({ items }, { status: 200 });
  }
}
