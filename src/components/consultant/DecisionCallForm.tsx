import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";
import { analyticsService } from "@/services/analyticsService";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Short first-contact form: four fields, no file, no math question.
 * Posts to the existing /api/contact route, so the API is unchanged.
 * Bots are filtered with a hidden honeypot field instead of a visible question.
 */
export const DecisionCallForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const started = useRef(false);

  const onFirstInput = () => {
    if (started.current) return;
    started.current = true;
    analyticsService.trackEvent("form_start", { category: "conversion", form: "decision_call" });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const organisation = String(form.get("organisation") || "").trim();
    const decision = String(form.get("decision") || "").trim();

    // Honeypot: real people never see or fill this field.
    if (form.get("website")) {
      setStatus("sent");
      return;
    }
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || decision.length < 10) {
      setError("Please add your name, a work email and a sentence about the decision.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          title: `Decision call request${organisation ? ` – ${organisation}` : ""}`,
          body: `Organisation: ${organisation || "not given"}\n\nDecision they are facing:\n${decision}`,
          anti_robot_answer: "honeypot-passed",
          interest: "decision-call",
          package: "Decision call",
        }),
      });
      if (!response.ok) throw new Error("send failed");
      setStatus("sent");
      analyticsService.trackFormSubmission("decision_call", true);
    } catch {
      setStatus("error");
      analyticsService.trackFormSubmission("decision_call", false);
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-white border border-gray-100 p-8 text-center shadow-sm">
        <CheckCircle className="w-10 h-10 text-[#EA3E3A] mx-auto mb-4" />
        <p className="text-xl font-bold font-manrope text-gray-900 mb-2">Thank you — I'll reply within 24 hours.</p>
        <p className="text-gray-600 font-manrope">If it's urgent, you can also book a slot directly in my calendar.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onInput={onFirstInput} className="rounded-2xl bg-white border border-gray-100 p-6 sm:p-8 shadow-sm space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="dc-name" className="font-manrope">Your name</Label>
          <Input id="dc-name" name="name" autoComplete="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dc-email" className="font-manrope">Work email</Label>
          <Input id="dc-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="dc-org" className="font-manrope">Organisation <span className="text-gray-400 font-normal">(optional)</span></Label>
        <Input id="dc-org" name="organisation" autoComplete="organization" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="dc-decision" className="font-manrope">What product decision are you facing?</Label>
        <Textarea
          id="dc-decision"
          name="decision"
          rows={4}
          required
          placeholder="e.g. We're digitising a public-facing service and can't agree what the first release should cover."
        />
      </div>
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="dc-website">Website</label>
        <input id="dc-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="text-sm text-[#EA3E3A] font-manrope" role="alert">{error}</p>}
      {status === "error" && (
        <p className="text-sm text-[#EA3E3A] font-manrope" role="alert">
          Sorry, that didn't send. Please email <a className="underline" href="mailto:iva@lmn3.digital">iva@lmn3.digital</a>.
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto bg-gradient-to-r from-[#EA3E3A] to-[#F4A42C] text-white font-manrope font-semibold text-base px-8 py-3 h-auto"
      >
        {status === "sending" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : "Send — I'll reply within 24 hours"}
      </Button>
      <p className="text-xs text-gray-500 font-manrope">No sales sequence. Your message goes straight to me.</p>
    </form>
  );
};
