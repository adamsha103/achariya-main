// Phone numbers: only a 10-digit Indian mobile number (starting 6, 7, 8 or 9) is accepted.
// onlyDigits keeps what the visitor types to digits, at most 10 (a pasted "+91 98765 43210" becomes "9876543210").
export const onlyDigits = (v: string) => {
  const d = v.replace(/\D/g, "");
  return (d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 11 && d.startsWith("0") ? d.slice(1) : d).slice(0, 10);
};
export const isValidPhone = (v: string) => /^[6-9]\d{9}$/.test(v);
export const PHONE_ERROR = "Enter a valid 10-digit mobile number.";

// Sends a website form to /api/forms, which saves it in the Google Sheet.
// Returns the reference ID on success, or null if it could not be saved (the caller then falls back to email).
export async function submitForm(form: "school" | "college" | "contact", fields: Record<string, string>): Promise<string | null> {
  try {
    const res = await fetch("/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, fields }),
    });
    const out = await res.json().catch(() => null);
    return res.ok && out?.ok ? (out.id ?? "") : null;
  } catch {
    return null;
  }
}
