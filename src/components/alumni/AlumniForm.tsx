"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { onlyDigits, isValidPhone, PHONE_ERROR } from "@/lib/submitForm";

// Alumni sign-up: opens the visitor's email app with the details filled in, like the admission form
const FIELD = "w-full rounded-xl bg-white px-4 py-3 text-sm text-[#14183a] ring-1 ring-[#e6cf9a] placeholder:text-slate-400 outline-none transition focus:ring-2 focus:ring-[#c9962c]";

export default function AlumniForm() {
  const [sent, setSent] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [form, setForm] = useState({ name: "", batch: "", campus: "", email: "", phone: "", work: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.phone && !isValidPhone(form.phone)) { setPhoneError(PHONE_ERROR); return; }
    setSent(true);
    const body = [
      `Name: ${form.name}`,
      `Batch / year of passing: ${form.batch}`,
      `School or college: ${form.campus}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Currently: ${form.work}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:hello@achariya.org?subject=${encodeURIComponent(`Alumni registration: ${form.name}`)}&body=${encodeURIComponent(body)}`;
  };

  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-5 sm:p-8 text-center ring-1 ring-[#e6cf9a]">
        <CheckCircle2 className="mx-auto w-12 h-12 text-emerald-600" aria-hidden="true" />
        <p className="mt-3 font-bold text-lg text-[#14183a]">Thank you for reconnecting!</p>
        <p className="mt-1 text-sm text-slate-600">Your email app has opened with your details. Send the email and our alumni team will get in touch.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-3">
      <input required className={FIELD} placeholder="Full name *" value={form.name} onChange={set("name")} aria-label="Full name" />
      <input required className={FIELD} placeholder="Batch / year of passing *" value={form.batch} onChange={set("batch")} aria-label="Batch or year of passing" />
      <input required className={`${FIELD} sm:col-span-2`} placeholder="ACHARIYA school or college *" value={form.campus} onChange={set("campus")} aria-label="ACHARIYA school or college" />
      <input required type="email" className={FIELD} placeholder="Email *" value={form.email} onChange={set("email")} aria-label="Email" />
      <div>
        <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} pattern="[6-9][0-9]{9}" title={PHONE_ERROR} className={`${FIELD} ${phoneError ? "ring-2 ring-[#98141a]" : ""}`} placeholder="10-digit mobile number" value={form.phone}
          onChange={(e) => { setForm((f) => ({ ...f, phone: onlyDigits(e.target.value) })); setPhoneError(""); }}
          onBlur={() => setPhoneError(form.phone && !isValidPhone(form.phone) ? PHONE_ERROR : "")}
          aria-label="Mobile number" aria-invalid={!!phoneError} />
        {phoneError && <p className="mt-1 text-xs font-semibold text-[#98141a]" role="alert">{phoneError}</p>}
      </div>
      <input className={`${FIELD} sm:col-span-2`} placeholder="What are you doing now? (study / work / city)" value={form.work} onChange={set("work")} aria-label="What you are doing now" />
      <textarea rows={3} className={`${FIELD} sm:col-span-2 resize-none`} placeholder="Share a memory, or how you would like to give back" value={form.message} onChange={set("message")} aria-label="Message" />
      <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#7a0f14_0%,#98141a_55%,#b3262c_100%)] px-7 py-3.5 text-sm font-bold text-white ring-2 ring-[#e8b531] shadow-[0_0_20px_rgba(240,191,60,0.4)] transition-all hover:-translate-y-0.5">
        <Send size={16} className="text-[#f6c945]" aria-hidden="true" /> Join the Alumni Network
      </button>
    </form>
  );
}
