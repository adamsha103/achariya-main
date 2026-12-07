// Server-side integration with MyClassboard (MCB) Digital Campaign Enquiry API.
// Uses the official EmbedCodeGUID for Achariya Educational Public Trust (www.achariya.in).

const MCB_API_BASE = "https://digitalcampaign.myclassboard.com/api/Enquiry";
const DEFAULT_GUID = "E0504AA6-7C8B-4625-B662-7FA3B4F87448";
const DEFAULT_REFERRER = "www.achariya.in";
export const MCB_DEFAULT_ACADEMIC_YEAR_ID = "19"; // 2027-2028
export const MCB_DEFAULT_ACADEMIC_YEAR_LABEL = "2027-2028";

export interface McbOrgInfo {
  tokenID: string;
  branchID?: number;
  digitalSourceID?: number;
  queryContactSourceID?: number;
  queryModeOfEntryID?: number;
}

export interface McbAcademicYear {
  academicYearID: number;
  academicYear: string;
}

export interface McbClassItem {
  classID: number;
  className: string;
  classSequenceNo?: number;
  boardID?: number;
}


export interface McbSavePayload {
  utm_source: string;
  utm_campaign: string;
  AcademicYearID: string;
  BranchID: string;
  StudentName: string;
  DOB: string; // "dd M yyyy", e.g. "15 May 2018"
  Gender: boolean; // true = Male, false = Female
  FatherName: string;
  FatherMobile: string;
  FatherEmailID: string;
  Class: string;
  ClassID: string;
}

let cachedOrg: { data: McbOrgInfo; expiresAt: number } | null = null;

export async function getMcbOrgInfo(forceRefresh = false): Promise<McbOrgInfo | null> {
  if (!forceRefresh && cachedOrg && Date.now() < cachedOrg.expiresAt) {
    return cachedOrg.data;
  }

  const guid = process.env.MCB_EMBED_GUID || DEFAULT_GUID;
  const referrer = process.env.MCB_REFERRER || DEFAULT_REFERRER;
  const url = `${MCB_API_BASE}/GetOrgInfoByGUIDWebURL?UrlReferrer=${encodeURIComponent(referrer)}&GUID=${encodeURIComponent(guid)}`;

  try {
    const res = await fetch(url, { method: "GET", cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as McbOrgInfo | null;
    if (!data?.tokenID) return null;
    cachedOrg = { data, expiresAt: Date.now() + 10 * 60 * 1000 };
    return data;
  } catch {
    return null;
  }
}

export async function getMcbClasses(
  branchId: string | number,
  academicYearId: string | number = MCB_DEFAULT_ACADEMIC_YEAR_ID,
): Promise<McbClassItem[]> {
  const fetchWithOrg = async (org: McbOrgInfo) => {
    const url = `${MCB_API_BASE}/GetBranchAcademicYearClassesForEnquiry?BranchID=${encodeURIComponent(String(branchId))}&AcademicYearID=${encodeURIComponent(String(academicYearId))}`;
    return fetch(url, {
      method: "GET",
      headers: { Authorization: org.tokenID },
      cache: "no-store",
    });
  };

  let org = await getMcbOrgInfo();
  if (!org) return [];

  try {
    let res = await fetchWithOrg(org);
    if (res.status === 401 || res.status === 403) {
      org = await getMcbOrgInfo(true);
      if (!org) return [];
      res = await fetchWithOrg(org);
    }
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as McbClassItem[]) : [];
  } catch {
    return [];
  }
}

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Converts "YYYY-MM-DD" (from HTML date input) to MCB's "dd M yyyy" format (e.g. "05 May 2018").
export function formatDobForMcb(input: string): string {
  const trimmed = input.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = match[3];
  if (monthIdx < 0 || monthIdx > 11) return trimmed;
  return `${day} ${SHORT_MONTHS[monthIdx]} ${year}`;
}

export async function saveMcbEnquiry(
  payload: McbSavePayload,
): Promise<{ ok: boolean; message?: string }> {
  const postWithOrg = async (org: McbOrgInfo) => {
    const body = {
      ...payload,
      QueryContactSourceID: org.queryContactSourceID ?? 24,
      DigitalSourceID: org.digitalSourceID ?? 14,
      QueryModeOfEntryID: org.queryModeOfEntryID ?? 0,
    };
    return fetch(`${MCB_API_BASE}/Save_EnquiryDetails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: org.tokenID,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  };

  let org = await getMcbOrgInfo();
  if (!org) return { ok: false, message: "MCB token unavailable" };

  try {
    let res = await postWithOrg(org);
    if (res.status === 401 || res.status === 403) {
      org = await getMcbOrgInfo(true);
      if (!org) return { ok: false, message: "MCB token refresh failed" };
      res = await postWithOrg(org);
    }
    const text = await res.text().catch(() => "");
    if (!res.ok) return { ok: false, message: text || `HTTP ${res.status}` };
    // MCB returns a JSON string like "Enquiry saved successfully..." or plain text on HTTP 200
    let parsed = text;
    try {
      const json = JSON.parse(text);
      if (typeof json === "string") parsed = json;
      else if (json && typeof json === "object" && "message" in json) parsed = String((json as { message: unknown }).message);
    } catch {
      // keep raw text
    }
    return { ok: true, message: parsed };
  } catch {
    return { ok: false, message: "MCB unreachable" };
  }
}
