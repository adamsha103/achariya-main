"use client";

import { useEffect, useMemo, useState } from "react";
import { School, GraduationCap, HelpCircle, PhoneCall, Mail, CheckCircle2, Send, Loader2 } from "lucide-react";
import { higherEducationData } from "@/data/collegesData";

type EnquiryType = "School" | "College" | "Other";

interface SchoolRow {
  schoolName: string;
  district: string;
  state: string;
}

const NOT_SURE = "Not sure – please advise";

const TYPES: { id: EnquiryType; icon: typeof School }[] = [
  { id: "School", icon: School },
  { id: "College", icon: GraduationCap },
  { id: "Other", icon: HelpCircle },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/20";

const EMPTY = { name: "", phone: "", email: "", campus: "", message: "" };

// Admission & enquiry form. The campus name is stored exactly as the school/college
// name, which is what the admin panel uses to show each enquiry to that campus's team.
export default function EnquiryForm() {
  const [type, setType] = useState<EnquiryType>("School");
  const [form, setForm] = useState(EMPTY);
  const [schools, setSchools] = useState<SchoolRow[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/schools")
      .then((res) => res.json())
      .then((json) => json.success && Array.isArray(json.data) && setSchools(json.data))
      .catch(() => {});
  }, []);

  const campusOptions = useMemo(() => {
    if (type === "School") return [...schools.map((s) => s.schoolName).sort(), NOT_SURE];
    if (type === "College") return [...higherEducationData.map((c) => c.name), NOT_SURE];
    return [];
  }, [type, schools]);

  const update = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.phone.trim() || (type !== "Other" && !form.campus)) {
      setError("Please fill in your name, phone number and campus.");
      return;
    }

    const campus = type === "Other" ? "General enquiry" : form.campus;
    const school = schools.find((s) => s.schoolName === campus);
    const region = school ? school.district : type === "College" ? "Puducherry" : "General";

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // The enquiry API keeps its admission-form field names
          studentName: form.name,
          parentName: form.name,
          phone: form.phone,
          email: form.email,
          grade: `${type} enquiry`,
          region,
          campus,
          message: form.message,
          sourcePage: "home-enquiry",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      console.error("Enquiry submit failed:", err);
      setStatus("error");
      setError("We couldn't send your enquiry just now. Please try again, or call 1800 890 6019 (toll free).");
    }
  };

  return (
    <section id="enquiry" className="pt-5 pb-14 sm:pt-6 sm:pb-20 bg-[linear-gradient(180deg,#ffffff_0%,#fff6f4_100%)] scroll-mt-28">
      <div className="site-container">
        <div className="grid xl:grid-cols-[0.9fr_1.1fr] rounded-3xl overflow-hidden shadow-[0_30px_70px_-30px_rgba(120,0,8,0.45)] bg-white">
          {/* Info panel */}
          <div className="relative overflow-hidden bg-[linear-gradient(140deg,#98141a_0%,#7a0f14_100%)] text-white p-7 sm:p-10">
            <span className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-brand-gold/20 blur-2xl" aria-hidden="true" />
            <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em]">Admissions 2026-27</span>
            <h2 className="mt-2 font-heading font-black uppercase text-3xl sm:text-4xl leading-tight">
              Admission &amp; Enquiry
            </h2>
            <p className="mt-4 text-white/85 leading-relaxed max-w-md">
              Tell us a little about what you&apos;re looking for. Your enquiry goes straight to the right
              campus team, who will call you back.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Reply from the campus team", "Campus visit on request", "Help choosing the right board or stream"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-brand-gold shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-3 text-sm">
              <a href="tel:18008906019" className="flex items-center gap-3 hover:text-brand-gold transition-colors">
                <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center"><PhoneCall size={17} /></span>
                1800 890 6019 (Toll Free)
              </a>
              <a href="mailto:admissions@achariya.org" className="flex items-center gap-3 hover:text-brand-gold transition-colors">
                <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center"><Mail size={17} /></span>
                admissions@achariya.org
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10">
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <CheckCircle2 size={56} className="text-emerald-500" />
                <h3 className="mt-4 font-heading font-black text-2xl text-[#14183a]">Thank you!</h3>
                <p className="mt-2 text-slate-600 max-w-sm">
                  Your enquiry has reached our admissions team. We&apos;ll be in touch shortly.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-brand-red font-bold text-sm cursor-pointer">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <fieldset>
                  <legend className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Enquiry type *</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {TYPES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={type === t.id}
                        onClick={() => { setType(t.id); setForm((f) => ({ ...f, campus: "" })); }}
                        className={`flex items-center justify-center gap-2 rounded-xl border-2 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                          type === t.id ? "border-brand-red bg-rose-50 text-brand-red" : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        <t.icon size={17} /> {t.id}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Name *</span>
                    <input className={inputClass} value={form.name} onChange={update("name")} autoComplete="name" required />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Phone *</span>
                    <input className={inputClass} value={form.phone} onChange={update("phone")} type="tel" inputMode="tel" autoComplete="tel" required />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Email</span>
                    <input className={inputClass} value={form.email} onChange={update("email")} type="email" autoComplete="email" />
                  </label>
                  {type !== "Other" && (
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Campus *</span>
                      <select className={inputClass} value={form.campus} onChange={update("campus")} required>
                        <option value="">Select a {type.toLowerCase()}</option>
                        {campusOptions.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Message</span>
                  <textarea className={`${inputClass} min-h-[110px] resize-y`} value={form.message} onChange={update("message")} placeholder="Grade or course you're interested in, questions, best time to call…" />
                </label>

                {error && <p role="alert" className="text-sm text-brand-red font-medium">{error}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-red-900/25 transition-colors cursor-pointer"
                >
                  {status === "sending" ? <Loader2 size={17} className="animate-spin" /> : <Send size={16} />}
                  {status === "sending" ? "Sending…" : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
