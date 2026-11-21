"use client";

import React, { useState, useEffect, useMemo } from "react";
import { User, Users, Phone, Mail, MapPin, Building2, GraduationCap, MessageSquare, type LucideIcon } from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";

interface AdmissionFormProps {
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
  region: MapPin,
  campus: Building2,
  grade: GraduationCap,
  message: MessageSquare,
};

export default function AdmissionForm({
  defaultRegion = "",
  defaultCampus = "",
  sourcePage = "home",
  compact = false,
  hideHeading = false,
  wide = false
}: AdmissionFormProps) {
  const labelCls = compact
    ? "block text-xs font-bold text-[#14183a] mb-1"
    : "block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1";
  const fieldCls = compact
    ? "w-full pl-[30px] min-[360px]:pl-9 sm:pl-10 pr-1 min-[360px]:pr-3 sm:pr-4 py-2 text-[11.5px] min-[360px]:text-[13px] sm:text-sm bg-white border border-slate-200 rounded-xl text-[#14183a] focus:outline-none focus:ring-2 focus:ring-brand-red/40 focus:border-brand-red transition-all"
    : "w-full px-3 sm:px-4 py-2.5 text-[11.5px] min-[360px]:text-[13px] sm:text-sm bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all";
  const fieldIcon = (name: string) => {
    if (!compact) return null;
    const Icon = FIELD_ICONS[name];
    return <Icon size={16} className={`absolute left-2 min-[360px]:left-3 sm:left-3.5 ${name === "message" ? "top-3" : "top-1/2 -translate-y-1/2"} text-brand-red pointer-events-none`} />;
  };

  // Get unique districts from allSchoolsData for the dropdown
  const uniqueDistricts = useMemo(() => {
    return Array.from(new Set(allSchoolsData.map((s) => s.district))).sort();
  }, []);

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "",
    region: "",
    campus: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (
      !formData.studentName ||
      !formData.parentName ||
      !formData.phone ||
      !formData.grade ||
      !formData.region ||
      !formData.campus
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    // No backend: hand the enquiry to the visitor's email app
    const body = [
      `Student: ${formData.studentName}`,
      `Parent / Guardian: ${formData.parentName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Region: ${formData.region}`,
      `Campus: ${formData.campus}`,
      `Grade: ${formData.grade}`,
      `Message: ${formData.message}`,
      `Sent from: ${sourcePage}`,
    ].join("\n");
    window.location.href = `mailto:hello@achariya.org?subject=${encodeURIComponent(`Admission enquiry: ${formData.studentName}`)}&body=${encodeURIComponent(body)}`;
    setStatus("success");
    setFormData({ studentName: "", parentName: "", phone: "", email: "", grade: "", region: "", campus: "", message: "" });
  };

  if (status === "success") {
    return (
      <div className="bg-white dark:bg-brand-dark/90 border border-emerald-500/20 shadow-xl rounded-2xl p-5 sm:p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-100 dark:border-emerald-900/50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl text-brand-dark/95 dark:text-brand-light/95">
          Almost done!
        </h3>
        <p className="text-sm text-brand-dark/50 dark:text-brand-light/60 font-medium">
          Your email app has opened with your enquiry filled in. Press Send to reach our admissions team, or call 1800 890 1969.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 px-5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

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

      <form onSubmit={handleSubmit} className={`font-sans text-sm ${compact ? "space-y-2.5" : "space-y-4"}`}>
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
            placeholder="Enter student's full name"
            className={`${fieldCls} font-medium`}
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
            placeholder="Enter parent's / guardian's full name"
            className={`${fieldCls} font-medium`}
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
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
              className={`${fieldCls} font-medium`}
            />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className={labelCls}>
              Email Address
            </label>
            <div className="relative">
              {fieldIcon("email")}
              <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={`${fieldCls} font-medium`}
            />
            </div>
          </div>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? "gap-3" : "gap-4"}`}>
          {/* Region */}
          <div>
            <label className={labelCls}>
              Admission Region *
            </label>
            <div className="relative">
              {fieldIcon("region")}
              <select
                name="region"
                value={formData.region}
                onChange={handleChange}
                required
                className={`${fieldCls} appearance-none font-medium sm:font-semibold cursor-pointer`}
              >
                <option value="">Select Region</option>
                {uniqueDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Campus */}
          <div>
            <label className={labelCls}>
              Select School Campus *
            </label>
            <div className="relative">
              {fieldIcon("campus")}
              <select
                name="campus"
                value={formData.campus}
                onChange={handleChange}
                required
                disabled={!formData.region}
                className={`${fieldCls} appearance-none font-medium sm:font-semibold cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed`}
              >
                <option value="">Select Campus</option>
                {filteredCampuses.map((s) => (
                  <option key={s.id} value={s.schoolName}>
                    {s.shortName}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Grade */}
        <div>
          <label className={labelCls}>
            Grade of Interest *
          </label>
          <div className="relative">
            {fieldIcon("grade")}
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              required
              className={`${fieldCls} appearance-none font-medium sm:font-semibold cursor-pointer`}
            >
              <option value="">Select Grade</option>
              <option value="Pre-Montessori">Pre-Montessori / Play Group</option>
              <option value="Montessori">Montessori (1, 2, 3)</option>
              <option value="Kindergarten">Kindergarten (LKG, UKG)</option>
              <option value="Primary">Primary (Grades 1 - 5)</option>
              <option value="Middle School">Middle School (Grades 6 - 8)</option>
              <option value="High School">High School (Grades 9 - 10)</option>
              <option value="Higher Secondary">Higher Secondary (Grades 11 - 12)</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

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
            placeholder="Tell us about your child's interests, or ask us anything"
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
              ? "py-3 px-6 text-sm bg-[linear-gradient(180deg,#b3262c,#7a0f14)] hover:brightness-110 ring-2 ring-brand-gold/70"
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
