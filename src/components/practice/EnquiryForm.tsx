import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, Loader2 } from "lucide-react";
import { enquiryAreas, site } from "@/content/site";
import { analyticsService } from "@/services/analyticsService";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "organisation" | "challenge", string>>;

const field =
  "w-full rounded-md border border-[#D4D4D4] bg-white px-3.5 py-3 font-manrope text-[#1A1A1A] placeholder:text-[#6B6B6B] focus:border-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/15";
const labelClass = "mb-1.5 block font-manrope text-sm font-semibold text-[#1A1A1A]";
const errorClass = "mt-1.5 font-manrope text-sm text-[#B42318]";

/**
 * Enquiry form: organisation, challenge and area of interest.
 * Posts to the existing /api/contact route (API unchanged).
 * Choosing "Collaboration" (or arriving with ?area=collaboration) adapts the question for contractors.
 * Spam protection: a hidden honeypot field instead of a visible puzzle.
 */
export const EnquiryForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef(false);
  const [params] = useSearchParams();
  const [area, setArea] = useState("not-sure");
  useEffect(() => {
    const linked = enquiryAreas.find((a) => a.value === params.get("area"));
    if (linked) setArea(linked.value);
  }, [params]);
  const collaboration = area === "collaboration";

  const onFirstInput = () => {
    if (started.current) return;
    started.current = true;
    analyticsService.trackEvent("form_start", { category: "conversion", form: "enquiry" });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) || "").trim();
    const name = get("name");
    const email = get("email");
    const organisation = get("organisation");
    const challenge = get("challenge");

    if (form.get("website")) {
      setStatus("sent"); // honeypot filled: silently drop
      return;
    }

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!collaboration && organisation.length < 2) next.organisation = "Please enter your organisation.";
    if (challenge.length < 20) next.challenge = collaboration ? "Please tell me about your work in a sentence or two." : "Please describe the challenge in a sentence or two.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }

    const areaLabel = enquiryAreas.find((a) => a.value === area)?.label ?? "Not sure yet";
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          title: collaboration ? `Collaboration – ${name}` : `Project enquiry – ${organisation}`,
          body: `Organisation: ${organisation || "Not given"}\nArea of interest: ${areaLabel}\n\n${collaboration ? "About" : "Challenge"}:\n${challenge}`,
          anti_robot_answer: "honeypot-passed",
          interest: area,
          package: areaLabel,
        }),
      });
      if (!response.ok) throw new Error("send failed");
      setStatus("sent");
      analyticsService.trackFormSubmission("enquiry", true);
    } catch {
      setStatus("error");
      analyticsService.trackFormSubmission("enquiry", false);
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-[#E5E5E5] bg-white p-8" role="status">
        <CheckCircle className="mb-4 h-8 w-8 text-brand-action" aria-hidden="true" />
        <p className="mb-2 font-editorial text-2xl font-bold text-[#1A1A1A]">Thank you. Your message has reached me.</p>
        <p className="font-manrope text-[#404040]">I'll reply personally, {site.responseTime}.</p>
      </div>
    );
  }

  const describedBy = (k: keyof Errors) => (errors[k] ? `enq-${k}-error` : undefined);

  return (
    <form onSubmit={onSubmit} onInput={onFirstInput} noValidate className="relative space-y-5 rounded-lg border border-[#E5E5E5] bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className={labelClass}>Name</label>
          <input id="enq-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
          {errors.name && <p id="enq-name-error" className={errorClass}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="enq-email" className={labelClass}>Work email</label>
          <input id="enq-email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {errors.email && <p id="enq-email-error" className={errorClass}>{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-organisation" className={labelClass}>Organisation{collaboration && " (optional)"}</label>
          <input id="enq-organisation" name="organisation" autoComplete="organization" className={field} aria-invalid={!!errors.organisation} aria-describedby={describedBy("organisation")} />
          {errors.organisation && <p id="enq-organisation-error" className={errorClass}>{errors.organisation}</p>}
        </div>
        <div>
          <label htmlFor="enq-area" className={labelClass}>Area of interest</label>
          <select id="enq-area" name="area" value={area} onChange={(e) => setArea(e.target.value)} className={field}>
            {enquiryAreas.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="enq-challenge" className={labelClass}>{collaboration ? "What do you do, and how would you like to collaborate?" : "What challenge are you working on?"}</label>
        <textarea
          id="enq-challenge"
          name="challenge"
          rows={5}
          className={field}
          placeholder={collaboration ? "A few sentences on your field, experience and availability. Links are welcome." : "A few sentences on the context, what you're trying to achieve and any timing."}
          aria-invalid={!!errors.challenge}
          aria-describedby={describedBy("challenge")}
        />
        {errors.challenge && <p id="enq-challenge-error" className={errorClass}>{errors.challenge}</p>}
      </div>

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className={errorClass} role="alert">
          Sorry, the message didn't send. Please email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-action px-6 py-3.5 font-manrope font-semibold text-white transition-colors hover:bg-brand-action-hover disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
        >
          {status === "sending" ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>) : "Send enquiry"}
        </button>
        <p className="font-manrope text-xs leading-relaxed text-[#525252] sm:max-w-xs sm:text-right">
          I use your details only to reply to this enquiry. See the <Link to="/privacy" className="underline">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
};
