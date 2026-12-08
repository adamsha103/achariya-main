// Receives every website form and forwards it to BOTH:
//   1. MyClassboard (MCB) CRM Call Center Leads (SaveEnquiryLeads, Lead Source = WEBSITE, AY 2027-2028)
//   2. Google Sheet backup (Apps Script web app in google-sheets/Code.gs)

import { allSchoolsData } from "@/data/allSchoolsData";
import { isValidPhone } from "@/lib/submitForm";
import { computeChildAgeFromDob, MCB_DEFAULT_ACADEMIC_YEAR_ID, saveMcbEnquiryLead } from "@/lib/mcb";

const FORMS = {
  school: [
    "studentName",
    "parentName",
    "phone",
    "email",
    "region",
    "campus",
    "grade",
    "gender",
    "dob",
    "message",
    "sourcePage",
    "academicYearId",
    "mcbBranchId",
    "mcbClassId",
    "mcbClassName",
    "utmSource",
    "utmCampaign",
  ],
  college: [
    "studentName",
    "parentName",
    "phone",
    "email",
    "college",
    "programme",
    "gender",
    "dob",
    "message",
    "sourcePage",
    "academicYearId",
    "mcbBranchId",
    "mcbClassId",
    "mcbClassName",
    "utmSource",
    "utmCampaign",
  ],
  contact: [
    "studentName",
    "parentName",
    "phone",
    "email",
    "region",
    "campus",
    "grade",
    "gender",
    "dob",
    "message",
    "sourcePage",
    "academicYearId",
    "mcbBranchId",
    "mcbClassId",
    "mcbClassName",
    "utmSource",
    "utmCampaign",
  ],
} as const;

type FormName = keyof typeof FORMS;

const OPTIONAL_KEYS = new Set([
  "message",
  "sourcePage",
  "gender",
  "dob",
  "academicYearId",
  "mcbBranchId",
  "mcbClassId",
  "mcbClassName",
  "utmSource",
  "utmCampaign",
]);

// Fields expected by the Google Sheet Apps Script webhook (google-sheets/Code.gs)
const SHEET_KEYS: Record<FormName, readonly string[]> = {
  school: ["studentName", "parentName", "phone", "email", "region", "campus", "grade", "message", "sourcePage", "gender", "dob", "utmSource", "utmCampaign"],
  college: ["studentName", "parentName", "phone", "email", "college", "programme", "message", "sourcePage", "gender", "dob", "utmSource", "utmCampaign"],
  contact: ["studentName", "parentName", "phone", "email", "region", "campus", "grade", "message", "gender", "dob", "utmSource", "utmCampaign"],
};

export async function POST(request: Request) {
  let body: { form?: string; fields?: Record<string, unknown>; website?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  // "website" is a hidden field people never see; bots that fill every box fill it too
  if (body.website) return Response.json({ ok: true });
  if (!body.form || !(body.form in FORMS)) return Response.json({ ok: false, error: "unknown form" }, { status: 400 });

  // Keep only the known fields of that form, as short plain text
  const form = body.form as FormName;
  const fields: Record<string, string> = {};
  for (const key of FORMS[form]) {
    const v = body.fields?.[key];
    if (typeof v === "string") fields[key] = v.trim().slice(0, 2000);
  }

  const missing = FORMS[form].filter((k) => !OPTIONAL_KEYS.has(k) && !fields[k]);
  if (missing.length) return Response.json({ ok: false, error: `missing: ${missing.join(", ")}` }, { status: 400 });
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ ok: false, error: "invalid email" }, { status: 400 });
  }

  // Phone: only a valid 10-digit mobile number is saved.
  const raw = (fields.phone ?? "").replace(/\D/g, "");
  const phone =
    raw.length === 12 && raw.startsWith("91")
      ? raw.slice(2)
      : raw.length === 11 && raw.startsWith("0")
        ? raw.slice(1)
        : raw;
  if (!isValidPhone(phone)) return Response.json({ ok: false, error: "invalid phone" }, { status: 400 });
  fields.phone = phone;

  // 1. Send to MyClassboard (MCB) Call Center Manage Leads (Lead Source: WEBSITE)
  const targetName = form === "college" ? fields.college : fields.campus;
  const matchedCampus = targetName
    ? allSchoolsData.find((c) => c.schoolName.toLowerCase() === targetName.toLowerCase())
    : undefined;
  const resolvedBranchId = /^\d+$/.test(fields.mcbBranchId ?? "")
    ? fields.mcbBranchId
    : matchedCampus?.mcbBranchId
      ? String(matchedCampus.mcbBranchId)
      : "";

  const mcbUtmCampaign =
    fields.utmCampaign || (fields.utmSource && fields.utmSource !== "Direct" ? fields.utmSource : "");

  const mcbPromise = resolvedBranchId
    ? saveMcbEnquiryLead({
        academicYearId: fields.academicYearId || MCB_DEFAULT_ACADEMIC_YEAR_ID,
        branchId: resolvedBranchId,
        childName: fields.studentName,
        parentName: fields.parentName,
        phone: fields.phone,
        grade: fields.mcbClassName || fields.grade || fields.programme || "-",
        classId: fields.mcbClassId || "0",
        region: fields.region || matchedCampus?.district || "",
        area: matchedCampus?.address?.line2 || "-",
        childAge: computeChildAgeFromDob(fields.dob),
        utmCampaign: mcbUtmCampaign,
      })
    : Promise.resolve({ ok: false, message: "skipped" });

  // 2. Send to Google Sheet webhook (backup / existing flow)
  const sheetsUrl = process.env.SHEETS_WEBHOOK_URL;
  const sheetFields: Record<string, string> = {};
  for (const k of SHEET_KEYS[form]) {
    if (fields[k] !== undefined) sheetFields[k] = fields[k];
  }
  const sheetPromise = sheetsUrl
    ? fetch(sheetsUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ secret: process.env.SHEETS_SECRET ?? "", form, fields: sheetFields }),
        redirect: "follow",
        cache: "no-store",
      })
        .then(async (res) => {
          const out = await res.json().catch(() => null);
          return out?.ok ? { ok: true, id: String(out.id ?? "") } : { ok: false, id: "" };
        })
        .catch(() => ({ ok: false, id: "" }))
    : Promise.resolve({ ok: false, id: "" });

  const [mcbResult, sheetResult] = await Promise.all([mcbPromise, sheetPromise]);

  if (!mcbResult.ok && !sheetResult.ok) {
    return Response.json(
      { ok: false, error: "submission failed", mcbError: mcbResult.message },
      { status: 502 },
    );
  }

  return Response.json({
    ok: true,
    id: sheetResult.id,
    mcbSaved: mcbResult.ok,
    sheetSaved: sheetResult.ok,
    ...(process.env.NODE_ENV !== "production" && mcbResult.message ? { mcbMessage: mcbResult.message } : {}),
  });
}
