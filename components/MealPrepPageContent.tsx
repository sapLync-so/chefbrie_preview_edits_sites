"use client";

import { useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";
import { HotplateOrderButton } from "@/components/HotplateOrderButton";
import { MealPrepIntakeForm } from "@/components/MealPrepIntakeForm";
import { TurnstileField } from "@/components/TurnstileField";
import { Button } from "@/components/ui/button";
import { useFormStartedAt } from "@/lib/form-client-meta";
import { isMealPrepIntakeComplete, type MealPrepIntakeData } from "@/lib/meal-prep-intake";
import { buildMailtoFromContact, buildMailtoUrl, submitContact } from "@/lib/inquiry";
import { Reveal } from "@/components/motion/Reveal";

const emptyIntake = (): MealPrepIntakeData => ({
  clientName: "",
  emailPhone: "",
  dietaryRestrictions: "",
  acknowledgmentName: "",
  signatureDataUrl: "",
  signatureDate: "",
});

export function MealPrepPageContent() {
  const [intake, setIntake] = useState<MealPrepIntakeData>(emptyIntake);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const formStartedAt = useFormStartedAt();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isMealPrepIntakeComplete(intake)) return;
    setError(null);
    setStatus("sending");

    const payload = {
      formType: "meal-prep-intake" as const,
      company_website: honeypot,
      clientName: intake.clientName.trim(),
      emailPhone: intake.emailPhone.trim(),
      dietaryRestrictions: intake.dietaryRestrictions.trim(),
      acknowledgmentName: intake.acknowledgmentName.trim(),
      signatureDate: intake.signatureDate,
      signatureDataUrl: intake.signatureDataUrl,
    };

    const result = await submitContact(payload, { formStartedAt, turnstileToken: turnstileToken || undefined });
    if (result.ok) {
      setStatus("sent");
      return;
    }
    if (result.preview) {
      window.location.href = buildMailtoUrl(buildMailtoFromContact(payload));
      setStatus("mailto");
      return;
    }
    setError(result.error ?? "Could not send. Please try again or email chefbrie.01@gmail.com.");
    setStatus("idle");
  };

  const showHotplateStep = status === "sent" || status === "mailto";

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24">
      <p className="mb-4 font-sans text-xs uppercase tracking-[0.4em] text-gold">Meal Prep</p>
      <h1 className="mb-8 font-serif text-4xl font-light leading-tight md:text-5xl">
        Weekly meals, <span className="italic text-gold">chef-crafted</span>
      </h1>
      <div className="mb-12 space-y-5 font-sans text-base font-light leading-relaxed text-ink/75">
        <p>
          Chef Brie prepares fresh meals each week around your goals and preferences. Complete the intake form once so
          she can plan around allergies and dietary needs — then order each week on Hotplate when the menu is live.
        </p>
        <p>Pickup in Langhorne, PA (Sundays) or Princeton, NJ (Mondays). Custom plans and family bundles available on request.</p>
      </div>

      <Reveal className="mb-14 rounded-xl border border-gold/30 bg-bg-elevated p-6 md:p-8">
        <ol className="grid gap-8 md:grid-cols-2">
          <li>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold">Step 1</p>
            <h2 className="mt-2 font-serif text-xl font-light">Complete the intake form</h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/65">
              Contact details, allergies, preferences, and signed acknowledgment — sent directly to Chef Brie.
            </p>
          </li>
          <li>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold">Step 2</p>
            <h2 className="mt-2 font-serif text-xl font-light">View weekly menu &amp; order</h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink/65">
              After intake (or anytime if you&apos;ve already submitted), browse the current week and checkout on Hotplate.
            </p>
            <HotplateOrderButton className="mt-4" size="default" variant="outline" />
          </li>
        </ol>
      </Reveal>

      {showHotplateStep ? (
        <Reveal className="rounded-xl border border-gold/40 bg-gradient-to-br from-gold/15 to-transparent p-8 text-center shadow-glow">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-gold">Intake received</p>
          <h2 className="mt-3 font-serif text-2xl font-light">Next: order on Hotplate</h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-ink/70">
            {status === "sent"
              ? "Thank you — your intake form was sent to Chef Brie. Visit Hotplate to see this week's breakfast and dinner options, choose your meals, and complete your order."
              : "Your email app opened with the intake details ready to send. After you send it, use Hotplate to view the weekly menu and place your order."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <HotplateOrderButton />
          </div>
        </Reveal>
      ) : (
        <form onSubmit={handleSubmit} className="relative rounded-xl border border-border bg-bg-elevated p-6 md:p-8">
          <HoneypotField value={honeypot} onChange={setHoneypot} />
          <MealPrepIntakeForm data={intake} onChange={setIntake} />
          <div className="mt-8">
            <TurnstileField onToken={setTurnstileToken} />
          </div>
          {error ? <p className="mt-4 font-sans text-sm text-red-300">{error}</p> : null}
          <Button
            type="submit"
            className="mt-8"
            disabled={!isMealPrepIntakeComplete(intake) || status === "sending"}
          >
            {status === "sending" ? "Sending intake…" : "Submit intake form"}
          </Button>
        </form>
      )}

      {!showHotplateStep ? (
        <div className="mt-10 text-center">
          <p className="font-sans text-sm text-ink/55">Already submitted your intake?</p>
          <HotplateOrderButton className="mt-4" variant="outline" />
        </div>
      ) : null}
    </div>
  );
}