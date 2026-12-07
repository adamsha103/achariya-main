import { getMcbClasses, MCB_DEFAULT_ACADEMIC_YEAR_ID, MCB_DEFAULT_ACADEMIC_YEAR_LABEL } from "@/lib/mcb";

// Server-side proxy that fetches live 2027-2028 classes for a given MCB branchId.
// Keeps the MCB token on the server and avoids browser CORS issues on any host.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const branchId = searchParams.get("branchId")?.trim() ?? "";
  const academicYearId = searchParams.get("academicYearId")?.trim() || MCB_DEFAULT_ACADEMIC_YEAR_ID;

  if (!/^\d+$/.test(branchId)) {
    return Response.json({ ok: false, error: "invalid branchId", classes: [] }, { status: 400 });
  }

  const classes = await getMcbClasses(branchId, academicYearId);
  return Response.json(
    {
      ok: true,
      branchId,
      academicYearId,
      academicYear: MCB_DEFAULT_ACADEMIC_YEAR_LABEL,
      classes: classes.map((c) => ({
        classID: String(c.classID),
        className: c.className,
      })),
    },
    {
      headers: {
        // Cache briefly at CDN/browser so switching campuses feels instant
        "Cache-Control": "public, max-age=300, s-maxage=600",
      },
    },
  );
}
