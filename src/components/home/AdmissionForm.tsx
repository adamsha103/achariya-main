"use client";

import React, { useState, useEffect, useMemo, useId } from "react";
import SelectMenu from "@/components/ui/SelectMenu";
import { User, Users, Phone, Mail, MapPin, Building2, GraduationCap, MessageSquare, Calendar, type LucideIcon } from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";
import { higherEducationData } from "@/data/collegesData";
import { submitForm, onlyDigits, isValidPhone, PHONE_ERROR } from "@/lib/submitForm";
import { THANK_YOU_STORAGE_KEY } from "@/components/thank-you/ThankYouCard";

interface McbClassOption {
  classID: string;
  className: string;
}

const UTM_STORAGE_KEY = "achariya_utm";
const MCB_ACADEMIC_YEAR_ID = "19"; // 2027-2028

function readUtmParams(): { utmSource: string; utmCampaign: string } {
  if (typeof window === "undefined") return { utmSource: "Direct", utmCampaign: "" };
  try {
    const sp = new URLSearchParams(window.location.search);
    const urlSource = sp.get("utm_source")?.trim() ?? "";
    const urlCampaign = sp.get("utm_campaign")?.trim() ?? "";
    if (urlSource || urlCampaign) {
      const next = { utmSource: urlSource || "Direct", utmCampaign: urlCampaign };
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
      return next;
    }
    const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { utmSource?: string; utmCampaign?: string };
      return {
        utmSource: parsed.utmSource || "Direct",
        utmCampaign: parsed.utmCampaign || "",
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { utmSource: "Direct", utmCampaign: "" };
}

interface AdmissionFormProps {
  // "college": asks for a college and programme in place of the school region, campus and grade
  kind?: "school" | "college";
  // College mode: the college's name, pre-selected
  defaultCollege?: string;
  defaultRegion?: string;
  defaultCampus?: string;
  sourcePage?: string;
  // Tighter layout with field icons, for sitting inside another card
  compact?: boolean;
  // Leaves out the "Admission Enquiry" title and intro line
  hideHeading?: boolean;
  // Names side by side, for a wide card
  wide?: boolean;
}

const FIELD_ICONS: Record<string, LucideIcon> = {
  studentName: User,
  parentName: Users,
  phone: Phone,
  email: Mail,
  dob: Calendar,
  region: MapPin,
  campus: Building2,
  grade: GraduationCap,
  college: Building2,
  programme: GraduationCap,
  message: MessageSquare,
};

const PROGRAMMES = ["Undergraduate (UG)", "Postgraduate (PG)", "Not sure yet"];

const GRADES = [
  { value: "Pre-Montessori", label: "Pre-Montessori / Play Group" },
  { value: "Montessori", label: "Montessori (1, 2, 3)" },
  { value: "Kindergarten", label: "Kindergarten (LKG, UKG)" },
  { value: "Primary", label: "Primary (Grades 1 - 5)" },
  { value: "Middle School", label: "Middle School (Grades 6 - 8)" },
  { value: "High School", label: "High School (Grades 9 - 10)" },
  { value: "Higher Secondary", label: "Higher Secondary (Grades 11 - 12)" },
];

export default function AdmissionForm({
  kind = "school",
  defaultCollege = "",
  defaultRegion = "",
  defaultCampus = "",
  sourcePage = "home",
  compact = false,
  hideHeading = false,
  wide = false
}: AdmissionFormProps) {
  const labelCls = compact
    ? "max-sm:sr-only block text-xs font-bold text-[#14183a] mb-1"
    : "block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1";
  // Field text is 16px on phones and tablets (smaller text makes iPhones zoom the page when a field is tapped), 14px on desktop
  const fieldCls = compact
    ? "w-full pl-9 sm:pl-10 pr-3 py-2 text-base lg:text-sm bg-white border border-slate-200 rounded-xl text-[#14183a] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red/40 focus:border-brand-red transition-all"
    : "w-full px-3 sm:px-4 py-2.5 text-base lg:text-sm bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all";
  // Dropdown boxes: the same height and text size as the text fields
  const boxH = compact ? "h-10" : "h-11";
  const selectCls = compact
    ? "min-h-10 text-base lg:text-sm font-semibold"
    : "min-h-11 text-base lg:text-sm font-semibold !bg-brand-dark/5 !border-brand-dark/10";
  const uid = useId();
  const fieldIcon = (name: string) => {
    if (!compact) return null;
    const Icon = FIELD_ICONS[name];
    return <Icon size={16} className={`absolute left-3 sm:left-3.5 ${name === "message" ? "top-3.5 sm:top-3" : "top-1/2 -translate-y-1/2"} text-brand-red pointer-events-none`} />;
  };

  // Get unique districts from allSchoolsData for the dropdown
  const uniqueDistricts = useMemo(() => {
    return Array.from(new Set(allSchoolsData.map((s) => s.district))).sort();
  }, []);

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    gender: "Male" as "Male" | "Female",
    dob: "",
    phone: "",
    email: "",
    grade: "",
    region: "",
    campus: "",
    college: higherEducationData.some((c) => c.name === defaultCollege) ? defaultCollege : "",
    programme: "",
    message: "",
  });
  const isCollege = kind === "college";

  const [mcbClasses, setMcbClasses] = useState<McbClassOption[]>([]);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  // Initialize default values
  useEffect(() => {
    // Attempt to match defaultRegion (case-insensitive)
    let matchedRegion = "";
    if (defaultRegion) {
      const match = uniqueDistricts.find(
        (d) => d.toLowerCase() === defaultRegion.toLowerCase()
      );
      if (match) matchedRegion = match;
    }

    // Attempt to match defaultCampus (match schoolName or shortName or schoolCode)
    let matchedCampus = "";
    if (defaultCampus) {
      const school = allSchoolsData.find(
        (s) =>
          s.schoolName.toLowerCase() === defaultCampus.toLowerCase() ||
          s.shortName.toLowerCase() === defaultCampus.toLowerCase() ||
          s.schoolCode.toLowerCase() === defaultCampus.toLowerCase()
      );
      if (school) {
        matchedCampus = school.schoolName;
        // If campus is found but region wasn't set, auto-set region from school
        if (!matchedRegion) {
          matchedRegion = school.district;
        }
      }
    }

    setFormData((prev) => ({
      ...prev,
      region: matchedRegion,
      campus: matchedCampus
    }));
  }, [defaultRegion, defaultCampus, uniqueDistricts]);

  // Filter campuses based on selected region
  const filteredCampuses = useMemo(() => {
    if (!formData.region) return [];
    return allSchoolsData.filter(
      (s) => s.district.toLowerCase() === formData.region.toLowerCase()
    );
  }, [formData.region]);

  // Reset campus selection if it's not valid for the new region
  useEffect(() => {
    if (formData.region) {
      const isValid = filteredCampuses.some((s) => s.schoolName === formData.campus);
      if (!isValid) {
        setFormData((prev) => ({
          ...prev,
          campus: filteredCampuses[0]?.schoolName || ""
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, campus: "" }));
    }
  }, [formData.region, filteredCampuses, formData.campus]);

  // Selected campus or college MCB Branch ID
  const selectedCampusObj = useMemo(() => {
    if (!formData.campus) return undefined;
    return filteredCampuses.find((s) => s.schoolName === formData.campus);
  }, [filteredCampuses, formData.campus]);

  const selectedCollegeObj = useMemo(() => {
    if (!formData.college) return undefined;
    return higherEducationData.find((c) => c.name === formData.college);
  }, [formData.college]);

  const activeMcbBranchId = isCollege ? selectedCollegeObj?.mcbBranchId : selectedCampusObj?.mcbBranchId;

  // Fetch live 2027-2028 classes/courses from MCB for the chosen school campus or college branch
  useEffect(() => {
    if (!activeMcbBranchId) {
      setMcbClasses([]);
      setLoadingClasses(false);
      return;
    }
    const controller = new AbortController();
    setLoadingClasses(true);
    fetch(`/api/mcb/classes?branchId=${activeMcbBranchId}&academicYearId=${MCB_ACADEMIC_YEAR_ID}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { classes?: McbClassOption[] } | null) => {
        if (controller.signal.aborted) return;
        const list = Array.isArray(data?.classes) ? data.classes : [];
        setMcbClasses(list);
        setFormData((prev) => {
          if (isCollege) {
            if (!prev.programme) return prev;
            const validValues = list.length ? list.map((c) => c.className) : PROGRAMMES;
            return validValues.includes(prev.programme) ? prev : { ...prev, programme: "" };
          }
          if (!prev.grade || !list.length) return prev;
          const stillValid = list.some((c) => c.className === prev.grade);
          return stillValid ? prev : { ...prev, grade: "" };
        });
      })
      .catch(() => {
        if (!controller.signal.aborted) setMcbClasses([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingClasses(false);
      });
    return () => controller.abort();
  }, [isCollege, activeMcbBranchId]);

  const gradeOptions = useMemo(() => {
    if (mcbClasses.length > 0) {
      return mcbClasses.map((c) => ({ value: c.className, label: c.className }));
    }
    return GRADES;
  }, [mcbClasses]);

  const programmeOptions = useMemo(() => {
    if (mcbClasses.length > 0) {
      return mcbClasses.map((c) => ({ value: c.className, label: c.className }));
    }
    return PROGRAMMES;
  }, [mcbClasses]);

  const setField = (name: keyof typeof formData) => (value: string) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const choiceMissing = isCollege
      ? !formData.college || !formData.programme || !formData.dob || !formData.gender
      : !formData.grade || !formData.region || !formData.campus || !formData.dob || !formData.gender;
    // Everything is required except the message
    if (!formData.studentName.trim() || !formData.parentName.trim() || !formData.phone || !formData.email.trim() || choiceMissing) {
      alert("Please fill in all required fields.");
      return;
    }
    if (!isValidPhone(formData.phone)) {
      setPhoneError(PHONE_ERROR);
      return;
    }

    setStatus("submitting");
    const { studentName, parentName, gender, dob, phone, email, region, campus, grade, college, programme, message } = formData;
    const formType = isCollege ? "college" : sourcePage === "contact" ? "contact" : "school";
    const { utmSource, utmCampaign } = readUtmParams();
    const selectedLabel = isCollege ? programme : grade;
    const matchedClass = mcbClasses.find((c) => c.className === selectedLabel);
    const mcbBranchId = activeMcbBranchId ? String(activeMcbBranchId) : "";
    const mcbClassId = matchedClass?.classID ?? "";
    const mcbClassName = matchedClass?.className ?? selectedLabel;

    // Sends to both MyClassboard (MCB) CRM and the Google Sheet backup
    const saved = await submitForm(
      formType,
      isCollege
        ? {
            studentName,
            parentName,
            gender,
            dob,
            phone,
            email,
            college,
            programme,
            message,
            sourcePage,
            academicYearId: MCB_ACADEMIC_YEAR_ID,
            mcbBranchId,
            mcbClassId,
            mcbClassName,
            utmSource,
            utmCampaign,
          }
        : {
            studentName,
            parentName,
            gender,
            dob,
            phone,
            email,
            region,
            campus,
            grade,
            message,
            sourcePage,
            academicYearId: MCB_ACADEMIC_YEAR_ID,
            mcbBranchId,
            mcbClassId,
            mcbClassName,
            utmSource,
            utmCampaign,
          },
    );

    try {
      window.sessionStorage.setItem(
        THANK_YOU_STORAGE_KEY,
        JSON.stringify({
          type: formType,
          source: sourcePage,
          ...(saved ? { ref: saved } : {}),
          ...(saved === null ? { fallback: "email" } : {}),
        }),
      );
    } catch {
      // Ignore storage restrictions; /thank-you still works without stored details
    }

    if (saved !== null) {
      window.location.assign("/thank-you");
      return;
    }

    // Not saved (sheet not set up or offline): hand the enquiry to the visitor's email app so it is not lost, then open /thank-you
    const body = [
      `Student: ${studentName}`,
      `Parent / Guardian: ${parentName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      ...(isCollege
        ? [`Gender: ${gender}`, `Date of Birth: ${dob}`, `College: ${college}`, `Programme: ${programme}`]
        : [`Gender: ${gender}`, `Date of Birth: ${dob}`, `Region: ${region}`, `Campus: ${campus}`, `Grade: ${grade}`]),
      `Message: ${message}`,
      `Sent from: ${sourcePage}`,
    ].join("\n");
    const subject = `${isCollege ? "College" : "Admission"} enquiry: ${studentName}`;
    const mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:hello@achariya.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    mailtoLink.click();
    window.setTimeout(() => {
      window.location.assign("/thank-you");
    }, 400);
  };

  return (
    <div className={compact ? "" : "bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 shadow-xl rounded-2xl p-6 md:p-8"}>
      {hideHeading ? null : compact ? (
        <div className="flex items-center gap-3 mb-3">
          <span className="w-11 h-11 shrink-0 rounded-xl bg-[linear-gradient(140deg,#c23a3f,#7a0f14)] text-white flex items-center justify-center shadow-md">
            <GraduationCap size={22} />
          </span>
          <div>
            <h3 className="font-heading font-black text-xl leading-tight text-[#14183a]">
              Admission <span className="text-brand-red">Enquiry</span>
            </h3>
            <p className="text-xs text-slate-600 font-medium">Share your details below &ndash; your child&apos;s ACHARIYA journey begins here.</p>
          </div>
        </div>
      ) : (
        <>
          <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg md:text-xl uppercase tracking-wide mb-1">
            Admission Enquiry
          </h3>
          <p className="text-xs text-brand-dark/50 dark:text-brand-light/60 font-medium mb-6">
            Share your details below &ndash; your child&apos;s ACHARIYA journey begins here.
          </p>
        </>
      )}

      {status === "error" && (
        <div className="p-3 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-bold mb-4">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className={`font-sans text-sm ${compact ? "space-y-2 sm:space-y-2.5" : "space-y-4"}`}>
        {/* Names: side by side in compact mode */}
        <div className={compact ? `grid grid-cols-1 ${wide ? "md:grid-cols-2 gap-3" : "gap-2.5"}` : "space-y-4"}>
        {/* Student Name */}
        <div>
          <label className={labelCls}>
            Student Name *
          </label>
          <div className="relative">
            {fieldIcon("studentName")}
            <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            required
            placeholder="Student's full name *"
            className={`${fieldCls} font-medium ${boxH}`}
          />
          </div>
        </div>

        {/* Parent Name */}
        <div>
          <label className={labelCls}>
            Parent / Guardian Name *
          </label>
          <div className="relative">
            {fieldIcon("parentName")}
            <input
            type="text"
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
            required
            placeholder="Parent's / guardian's name *"
            className={`${fieldCls} font-medium ${boxH}`}
          />
          </div>
        </div>

        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? "gap-3" : "gap-4"}`}>
          {/* Phone */}
          <div>
            <label className={labelCls}>
              Phone Number *
            </label>
            <div className="relative">
              {fieldIcon("phone")}
              <input
              type="tel"
              name="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              pattern="[6-9][0-9]{9}"
              title={PHONE_ERROR}
              value={formData.phone}
              onChange={(e) => { setField("phone")(onlyDigits(e.target.value)); setPhoneError(""); }}
              onBlur={() => setPhoneError(formData.phone && !isValidPhone(formData.phone) ? PHONE_ERROR : "")}
              required
              aria-invalid={!!phoneError}
              placeholder="10-digit mobile number *"
              className={`${fieldCls} font-medium ${boxH} ${phoneError ? "!border-brand-red" : ""}`}
            />
            </div>
            {phoneError && <p className="mt-1 text-xs font-semibold text-brand-red" role="alert">{phoneError}</p>}
          </div>

          {/* Email */}
          <div>
            <label className={labelCls}>
              Email Address *
            </label>
            <div className="relative">
              {fieldIcon("email")}
              <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email address *"
              className={`${fieldCls} font-medium ${boxH}`}
            />
            </div>
          </div>
        </div>

        {/* Date of Birth & Gender (shared by both School and College forms for MCB CRM) */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? "gap-3" : "gap-4"}`}>
          {/* Date of Birth */}
          <div>
            <label className={compact ? "block text-xs font-bold text-[#14183a] mb-1" : labelCls}>
              Student Date of Birth *
            </label>
            <div className="relative">
              {fieldIcon("dob")}
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                max={todayIso}
                required
                aria-label="Student Date of Birth"
                className={`${fieldCls} font-medium ${boxH}`}
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <span className={compact ? "block text-xs font-bold text-[#14183a] mb-1" : labelCls}>
              Gender *
            </span>
            <div className={`grid grid-cols-2 gap-2 ${boxH}`} role="radiogroup" aria-label="Student Gender">
              {(["Male", "Female"] as const).map((g) => {
                const active = formData.gender === g;
                return (
                  <label
                    key={g}
                    className={`flex items-center justify-center gap-2 rounded-xl border text-sm font-semibold cursor-pointer transition-all select-none ${
                      active
                        ? "border-brand-red bg-brand-red/10 text-brand-red ring-1 ring-brand-red/30"
                        : compact
                          ? "border-slate-200 bg-white text-[#14183a] hover:border-slate-300"
                          : "border-brand-dark/10 bg-brand-dark/5 text-brand-dark hover:border-brand-dark/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={active}
                      onChange={() => setFormData((prev) => ({ ...prev, gender: g }))}
                      className="sr-only"
                    />
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center ${
                        active ? "border-brand-red" : "border-slate-400"
                      }`}
                      aria-hidden="true"
                    >
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />}
                    </span>
                    {g}
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* College mode: which college, and live MCB programme/course (falls back to UG/PG if MCB has no classes yet) */}
        {isCollege && (
          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? "gap-3" : "gap-4"}`}>
            <div className="md:col-span-2">
              <label id={`${uid}-college`} className={labelCls}>College *</label>
              <SelectMenu labelId={`${uid}-college`} value={formData.college} onChange={setField("college")} placeholder="Select College *" options={higherEducationData.map((c) => c.name)} icon={compact ? Building2 : undefined} triggerClassName={selectCls} wrap />
            </div>
            <div className="md:col-span-2">
              <label id={`${uid}-programme`} className={labelCls}>Programme of Interest (2027&ndash;28) *</label>
              <SelectMenu
                labelId={`${uid}-programme`}
                value={formData.programme}
                onChange={setField("programme")}
                placeholder={loadingClasses ? "Loading programmes..." : "Select Programme *"}
                options={programmeOptions}
                disabled={loadingClasses}
                icon={compact ? GraduationCap : undefined}
                triggerClassName={selectCls}
                wrap
              />
            </div>
          </div>
        )}

        {/* School mode: region, campus, and live MCB grade */}
        {!isCollege && (
          <>
            <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? "gap-3" : "gap-4"}`}>
              <div>
                <label id={`${uid}-region`} className={labelCls}>Admission Region *</label>
                <SelectMenu labelId={`${uid}-region`} value={formData.region} onChange={setField("region")} placeholder="Select Region *" options={uniqueDistricts} icon={compact ? MapPin : undefined} triggerClassName={selectCls} wrap />
              </div>
              <div>
                <label id={`${uid}-campus`} className={labelCls}>Select School Campus *</label>
                <SelectMenu labelId={`${uid}-campus`} value={formData.campus} onChange={setField("campus")} placeholder={formData.region ? "Select School Campus *" : "School Campus *"} options={filteredCampuses.map((s) => ({ value: s.schoolName, label: s.shortName }))} disabled={!formData.region} icon={compact ? Building2 : undefined} triggerClassName={selectCls} wrap />
              </div>
            </div>
            <div>
              <label id={`${uid}-grade`} className={labelCls}>Grade of Interest (2027&ndash;28) *</label>
              <SelectMenu
                labelId={`${uid}-grade`}
                value={formData.grade}
                onChange={setField("grade")}
                placeholder={loadingClasses ? "Loading grades..." : "Select Grade *"}
                options={gradeOptions}
                disabled={loadingClasses}
                icon={compact ? GraduationCap : undefined}
                triggerClassName={selectCls}
                wrap
              />
            </div>
          </>
        )}

        {/* Message */}
        <div>
          <label className={labelCls}>
            Questions / Message
          </label>
          <div className="relative">
            {fieldIcon("message")}
            <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={compact ? 2 : 3}
            placeholder="Message (optional)"
            className={`${fieldCls} font-medium`}
          />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`relative overflow-hidden w-full text-white font-sans font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer ${
            compact
              ? "py-2.5 sm:py-3 px-6 text-sm bg-[linear-gradient(180deg,#b3262c,#7a0f14)] hover:brightness-110 ring-2 ring-brand-gold/70"
              : "py-3.5 px-6 text-xs uppercase tracking-wider bg-brand-red hover:bg-brand-red-dark"
          }`}
        >
          {compact && <span className="why-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden="true" />}
          {status === "submitting" ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

