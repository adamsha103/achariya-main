"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import AdmissionForm from "@/components/home/AdmissionForm";

// A button that opens the college enquiry form in a popup, with that college already chosen.
// The popup slides up from the bottom on phones and sits in the middle of the screen on larger devices.
export default function CollegeEnquiryButton({ college, className, children }: { college: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // While open: Escape closes it, the page behind does not scroll, and the close button takes focus
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`cursor-pointer ${className ?? ""}`}>
        {children}
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="college-enquiry-title">
            <div className="absolute inset-0 bg-[#14183a]/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div className="relative w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl">
              <div className="flex items-start justify-between gap-4 px-4 sm:px-7 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-slate-100">
                <div className="min-w-0">
                  <h3 id="college-enquiry-title" className="font-heading font-black text-lg sm:text-2xl leading-tight text-[#14183a]">
                    Admission <span className="text-brand-red">Enquiry</span>
                  </h3>
                  <p className="text-[13px] sm:text-sm text-slate-500 mt-0.5">{college}</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close enquiry form"
                  className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-brand-red hover:text-white text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="overflow-y-auto px-4 sm:px-7 py-3.5 sm:py-5">
                <AdmissionForm kind="college" defaultCollege={college} sourcePage="colleges" compact hideHeading wide />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
