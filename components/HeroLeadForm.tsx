"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { submitLead } from "@/lib/leads";

const NEEDS = ["New website", "Web application", "Online store", "Website redesign", "Not sure yet"];

const FIELD =
  "w-full rounded-md border border-white/60 bg-white/30 px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-mute/70 transition-colors focus:border-primary focus:bg-white/90 focus:outline-none focus:ring-2 focus:ring-primary/20";
const LABEL = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft";

/** Short enquiry form for the homepage hero. Posts to the same CRM as /contact. */
export function HeroLeadForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", need: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const message = [form.need && `Looking for: ${form.need}`, form.message].filter(Boolean).join("\n\n");
    const result = await submitLead({ name: form.name, email: form.email, phone: form.phone, message });
    if (result.ok) {
      track("generate_lead", { form_id: "hero" });
      setStatus("sent");
      setForm({ name: "", email: "", phone: "", need: "", message: "" });
    } else {
      setStatus("idle");
      setError(result.error);
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-5 font-display text-2xl text-ink">Thanks, we have your request.</p>
        <p className="mt-2 max-w-xs text-sm text-ink-soft">
          We will be in touch with next steps and your free estimate.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-describedby={error ? "hero-form-error" : undefined}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hero-name" className={LABEL}>Name</label>
          <input id="hero-name" name="name" required autoComplete="name" placeholder="Jane Doe" value={form.name} onChange={set("name")} className={FIELD} />
        </div>
        <div>
          <label htmlFor="hero-email" className={LABEL}>Work email</label>
          <input id="hero-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={set("email")} className={FIELD} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hero-phone" className={LABEL}>Phone <span className="font-normal normal-case tracking-normal text-ink-mute">(optional)</span></label>
          <input id="hero-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={set("phone")} className={FIELD} />
        </div>
        <div>
          <label htmlFor="hero-need" className={LABEL}>You need</label>
          <select id="hero-need" name="need" value={form.need} onChange={set("need")} className={FIELD}>
            <option value="">Choose one</option>
            {NEEDS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="hero-message" className={LABEL}>Project details</label>
        <textarea
          id="hero-message"
          name="message"
          required
          rows={3}
          placeholder="What are you building, and by when?"
          value={form.message}
          onChange={set("message")}
          className={`${FIELD} resize-none`}
        />
      </div>

      {error && (
        <p id="hero-form-error" role="alert" className="text-sm text-[#B42318]">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-md border border-white/40 bg-primary/80 px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_30px_-12px_rgba(180,71,31,0.6)] backdrop-blur-md transition-colors hover:bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-70 sm:text-base"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Get my free estimate
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-ink-mute">We use your details only to reply to this request.</p>
    </form>
  );
}
