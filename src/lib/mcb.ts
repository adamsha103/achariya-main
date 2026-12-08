// Server-side integration with MyClassboard (MCB) Digital Campaign Call Center Leads API.
// Uses the proven achariya.in SaveEnquiryLeads flow (QueryContactSourceID: 24 = WEBSITE)
// so leads appear directly in Admissions Plus CRM -> Call Center -> Manage Leads.

const MCB_API_BASE = "https://digitalcampaign.myclassboard.com/api/Enquiry";
const DEFAULT_REFERRER = "achariya.in";
const MCB_ORGANISATION_ID = 2;
const MCB_WEBSITE_SOURCE_ID = 24; // "WEBSITE" in Admissions Plus CRM -> Call Center -> Manage Leads (verified live)
export const MCB_DEFAULT_ACADEMIC_YEAR_ID = "19"; // 2027-2028
export const MCB_DEFAULT_ACADEMIC_YEAR_LABEL = "2027-2028";

export interface McbClassItem {
  classID: number;
  className: string;
  classSequenceNo?: number;
  boardID?: number;
}

export interface McbLeadInput {
  academicYearId?: string;
  branchId: string;
  childName: string;
  parentName: string;
  phone: string; // 10-digit Indian mobile number
  countryCode?: string;
  grade: string;
  classId?: string;
  region?: string;
  area?: string;
  childAge?: number;
  utmCampaign?: string;
}

// Exact locationID / locationName mapping from MCB GetLocations?AcademicYearID=19 + GetBranches
const CHENNAI_BRANCH_IDS = new Set([21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 69]);
const TAMILNADU_BRANCH_IDS = new Set([33, 34, 35, 36, 37, 38, 39, 40, 65]);
const PUDUCHERRY_BRANCH_IDS = new Set([
  41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 64, 66,
]);

export function getMcbLocationForBranch(
  branchId: string | number,
  fallbackRegion?: string,
): { cityId: string; cityName: string } {
  const numId = Number(branchId);
  if (CHENNAI_BRANCH_IDS.has(numId)) return { cityId: "2", cityName: "Chennai" };
  if (TAMILNADU_BRANCH_IDS.has(numId)) return { cityId: "4", cityName: "Tamilnadu" };
  if (PUDUCHERRY_BRANCH_IDS.has(numId)) return { cityId: "9", cityName: "Puducherry" };

  const region = (fallbackRegion ?? "").trim().toLowerCase();
  if (region.includes("chennai")) return { cityId: "2", cityName: "Chennai" };
  if (region.includes("puducherry") || region.includes("pondicherry") || region.includes("karaikal")) {
    return { cityId: "9", cityName: "Puducherry" };
  }
  return { cityId: "4", cityName: "Tamilnadu" };
}

// Computes numeric age in years (1 decimal place) from "YYYY-MM-DD" for MCB's ChildAge field.
export function computeChildAgeFromDob(dob?: string): number {
  const trimmed = (dob ?? "").trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return 0;
  const birth = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(birth.getTime())) return 0;
  const diffMs = Date.now() - birth.getTime();
  if (diffMs <= 0) return 0;
  const years = diffMs / (365.25 * 24 * 60 * 60 * 1000);
  const rounded = Math.round(years * 10) / 10;
  return rounded > 99 ? 0 : rounded;
}

let cachedToken: { token: string; expiresAt: number } | null = null;

export async function getMcbAuthToken(forceRefresh = false): Promise<string | null> {
  if (!forceRefresh && cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const referrer = process.env.MCB_REFERRER || DEFAULT_REFERRER;
  const url = `${MCB_API_BASE}/GetOrgInfoByWebURL?UrlReferrer=${encodeURIComponent(referrer)}`;

  try {
    const res = await fetch(url, { method: "GET", cache: "no-store" });
    if (!res.ok) return null;
    const rawText = (await res.text()).trim();
    if (!rawText) return null;
    let token = rawText;
    try {
      const parsed = JSON.parse(rawText);
      if (typeof parsed === "string") token = parsed.trim();
    } catch {
      // keep raw text token
    }
    if (!token) return null;
    cachedToken = { token, expiresAt: Date.now() + 10 * 60 * 1000 };
    return token;
  } catch {
    return null;
  }
}

export async function getMcbClasses(
  branchId: string | number,
  academicYearId: string | number = MCB_DEFAULT_ACADEMIC_YEAR_ID,
): Promise<McbClassItem[]> {
  const fetchWithToken = async (token: string) => {
    const url = `${MCB_API_BASE}/GetBranchAcademicYearClassesForEnquiry?BranchID=${encodeURIComponent(String(branchId))}&AcademicYearID=${encodeURIComponent(String(academicYearId))}`;
    return fetch(url, {
      method: "GET",
      headers: { Authorization: token },
      cache: "no-store",
    });
  };

  let token = await getMcbAuthToken();
  if (!token) return [];

  try {
    let res = await fetchWithToken(token);
    if (res.status === 401 || res.status === 403) {
      token = await getMcbAuthToken(true);
      if (!token) return [];
      res = await fetchWithToken(token);
    }
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as McbClassItem[]) : [];
  } catch {
    return [];
  }
}

export async function saveMcbEnquiryLead(
  input: McbLeadInput,
): Promise<{ ok: boolean; message?: string }> {
  const countryCode = input.countryCode || "+91";
  const location = getMcbLocationForBranch(input.branchId, input.region);

  const body = {
    OrganisationID: MCB_ORGANISATION_ID,
    BranchID: input.branchId,
    AssignedBranchID: input.branchId,
    AcademicYearID: input.academicYearId || MCB_DEFAULT_ACADEMIC_YEAR_ID,
    ChildName: input.childName || "-",
    MobileNo: `${countryCode}-${input.phone}`,
    ParentName: input.parentName || "-",
    CountryCode: countryCode,
    Grade: input.grade || "-",
    ClassID: input.classId && /^\d+$/.test(input.classId) ? input.classId : "0",
    QueryContactSourceID: MCB_WEBSITE_SOURCE_ID,
    CityID: location.cityId,
    CityName: location.cityName,
    Relation: "-",
    Area: input.area || "-",
    Address: "-",
    Latitude: "-",
    Longitude: "-",
    ChildAge: input.childAge ?? 0,
    SchoolName: "-",
    EmailBody: "",
    utm_campaign: input.utmCampaign || "",
  };

  const postWithToken = async (token: string) =>
    fetch(`${MCB_API_BASE}/SaveEnquiryLeads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

  let token = await getMcbAuthToken();
  if (!token) return { ok: false, message: "MCB token unavailable" };

  try {
    let res = await postWithToken(token);
    if (res.status === 401 || res.status === 403) {
      token = await getMcbAuthToken(true);
      if (!token) return { ok: false, message: "MCB token refresh failed" };
      res = await postWithToken(token);
    }
    const text = await res.text().catch(() => "");
    if (!res.ok) return { ok: false, message: text || `HTTP ${res.status}` };
    let parsed = text;
    try {
      const json = JSON.parse(text);
      if (typeof json === "string") parsed = json;
      else if (json && typeof json === "object" && "message" in json) {
        parsed = String((json as { message: unknown }).message);
      }
    } catch {
      // keep raw text
    }
    return { ok: true, message: parsed };
  } catch {
    return { ok: false, message: "MCB unreachable" };
  }
}
