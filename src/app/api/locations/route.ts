import { allSchoolsData } from "@/data/allSchoolsData";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Public JSON API for Admission Region and Campus dropdowns.
// Examples:
//   GET /api/locations                -> all regions + all campuses (schools & colleges)
//   GET /api/locations?region=Chennai -> campuses in Chennai only
//   GET /api/locations?type=school    -> schools only (or type=college)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const regionFilter = searchParams.get("region")?.trim().toLowerCase() ?? "";
  const typeFilter = searchParams.get("type")?.trim().toLowerCase() ?? "";

  let items = allSchoolsData.map((c) => ({
    id: c.id,
    code: c.schoolCode,
    mcbBranchId: c.mcbBranchId ?? null,
    name: c.schoolName,
    shortName: c.shortName,
    region: c.district,
    city: c.city,
    district: c.district,
    state: c.state,
    area: c.address.line2,
    type: c.type,
    board: c.board,
    classes: c.classes,
    address: c.fullAddress,
    phones: c.phones,
    emails: c.emails,
    lat: c.lat,
    lng: c.lng,
  }));

  if (typeFilter === "school" || typeFilter === "college") {
    items = items.filter((c) => c.type === typeFilter);
  }

  if (regionFilter) {
    items = items.filter((c) => c.region.toLowerCase() === regionFilter);
  }

  const regions = Array.from(new Set(items.map((c) => c.region))).sort();
  const byRegion: Record<string, typeof items> = {};
  for (const r of regions) {
    byRegion[r] = items.filter((c) => c.region === r);
  }

  return Response.json(
    {
      ok: true,
      count: items.length,
      regions,
      byRegion,
      campuses: items,
    },
    { headers: CORS_HEADERS },
  );
}




