import { Resend } from "resend";
import type { ContactSubmission } from "@/lib/contact/schemas";
import { parseSignatureBuffer } from "@/lib/contact/schemas";
import { formatMealPrepWeekParts, mealPrepWeekLineTotal } from "@/lib/meal-prep-lines";
import type { ContactRuntimeConfig } from "@/lib/contact/env";

function subjectFor(submission: ContactSubmission): string {
  switch (submission.formType) {
    case "meal-prep-intake":
      return `Meal prep intake — ${submission.clientName}`;
    case "meal-prep-booking":
      return `Meal prep booking — ${submission.clientName}`;
    case "meal-prep-custom-menu":
      return `Meal prep — custom menu request — ${submission.name}`;
    case "micro-catering-quote":
      return `Micro-Catering quote request — ${submission.name}`;
    case "supper-club-quote":
      return `Supper Club experience quote — ${submission.name}`;
    case "supper-club-artist":
      return `Supper Club artist application — ${submission.artistName}`;
    case "contact":
      return `Website contact — ${submission.name}`;
    case "general-booking":
      return `Booking request — ${submission.name}`;
    default: {
      const _exhaustive: never = submission;
      return _exhaustive;
    }
  }
}

function extractReplyTo(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  const trimmed = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/[^\s,]+@[^\s,]+\.[^\s,]+/);
  return match?.[0];
}

function submitterReplyTo(submission: ContactSubmission): string | undefined {
  switch (submission.formType) {
    case "contact":
    case "micro-catering-quote":
    case "supper-club-quote":
    case "meal-prep-custom-menu":
      return submission.email;
    case "meal-prep-intake":
    case "meal-prep-booking":
      return extractReplyTo(submission.emailPhone);
    case "general-booking":
      return extractReplyTo(submission.emailPhone);
    case "supper-club-artist":
      return extractReplyTo(submission.contact);
    default: {
      const _exhaustive: never = submission;
      return _exhaustive;
    }
  }
}

function plainTextHeader(submission: ContactSubmission): string[] {
  return [`Form: ${submission.formType}`, ""];
}

function joinPlainBody(header: string[], lines: string[]): string {
  return [...header, ...lines].join("\n");
}

function intakePlainLines(submission: {
  clientName: string;
  emailPhone: string;
  dietaryRestrictions: string;
  acknowledgmentName: string;
  signatureDate: string;
}): string[] {
  return [
    `Client: ${submission.clientName}`,
    `Email/Phone: ${submission.emailPhone}`,
    "",
    "Allergies & dietary:",
    submission.dietaryRestrictions,
    "",
    `Acknowledgment name: ${submission.acknowledgmentName}`,
    `Signature date: ${submission.signatureDate}`,
    "",
    "Signature PNG attached.",
  ];
}

function plainTextBody(submission: ContactSubmission): string {
  const header = plainTextHeader(submission);

  if (submission.formType === "meal-prep-intake") {
    return joinPlainBody(header, intakePlainLines(submission));
  }

  if (submission.formType === "meal-prep-booking") {
    return joinPlainBody(header, [
      `Client: ${submission.clientName}`,
      `Email/Phone: ${submission.emailPhone}`,
      "",
      "Allergies & dietary:",
      submission.dietaryRestrictions,
      "",
      `Acknowledgment name: ${submission.acknowledgmentName}`,
      `Signature date: ${submission.signatureDate}`,
      "",
      "Weeks:",
      ...submission.selectedWeeks.map((w) => {
        const parts = formatMealPrepWeekParts(w);
        return `- ${w.rotationLabel}: ${parts.join("; ")} ($${mealPrepWeekLineTotal(w).toFixed(2)})`;
      }),
      "",
      `Estimated subtotal: $${submission.subtotal.toFixed(2)}`,
      ...(submission.salesTax != null
        ? [`Estimated NJ sales tax (6.6%): $${submission.salesTax.toFixed(2)}`]
        : []),
      ...(submission.estimatedTotal != null
        ? [`Estimated total: $${submission.estimatedTotal.toFixed(2)}`]
        : []),
      ...(submission.paymentNote ? ["", submission.paymentNote] : []),
      "",
      "Signature PNG attached.",
    ]);
  }

  if (submission.formType === "meal-prep-custom-menu") {
    return joinPlainBody(header, [
      "Custom menu request (meal prep booking flow)",
      "",
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Phone: ${submission.phone}`,
      "",
      "What they would like:",
      submission.request,
    ]);
  }

  if (submission.formType === "micro-catering-quote" || submission.formType === "supper-club-quote") {
    return joinPlainBody(header, [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      ...(submission.phone ? [`Phone: ${submission.phone}`] : []),
      "",
      submission.details,
    ]);
  }

  if (submission.formType === "contact") {
    return joinPlainBody(header, [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      ...(submission.phone ? [`Phone: ${submission.phone}`] : []),
      ...(submission.service ? [`Service: ${submission.service}`] : []),
      ...(submission.referralSource ? [`How they heard about us: ${submission.referralSource}`] : []),
      "",
      submission.message,
    ]);
  }

  if (submission.formType === "general-booking") {
    return joinPlainBody(header, [
      `Name: ${submission.name}`,
      `Contact: ${submission.emailPhone}`,
      `Service: ${submission.service}`,
      `Preferred date: ${submission.preferredDate}`,
      ...(submission.message ? ["", submission.message] : []),
    ]);
  }

  if (submission.formType === "supper-club-artist") {
    return joinPlainBody(header, [
      `Artist: ${submission.artistName}`,
      `Medium: ${submission.medium}`,
      `Location: ${submission.location}`,
      `Contact: ${submission.contact}`,
      ...(submission.socialMedia ? [`Social media: ${submission.socialMedia}`] : []),
      "",
      submission.whyJoin,
    ]);
  }

  const _exhaustive: never = submission;
  return _exhaustive;
}

function htmlBody(submission: ContactSubmission): string {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>");

  const gold = "#c9a96e";
  const wrap = (title: string, body: string) =>
    `<div style="font-family:Georgia,serif;background:#0d0d0d;color:#f5f0e8;padding:24px;max-width:640px"><p style="color:${gold};letter-spacing:0.2em;text-transform:uppercase;font-size:11px">Chef Brie</p><h1 style="font-weight:300;font-size:22px">${esc(title)}</h1><div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#f5f0e8cc">${body}</div></div>`;

  if (submission.formType === "meal-prep-intake") {
    const lines = intakePlainLines(submission).map((line) => esc(line));
    return wrap(
      subjectFor(submission),
      `<p><strong>Client:</strong> ${esc(submission.clientName)}<br/><strong>Contact:</strong> ${esc(submission.emailPhone)}</p><p><strong>Dietary:</strong><br/>${esc(submission.dietaryRestrictions)}</p><p><strong>Acknowledgment:</strong> ${esc(submission.acknowledgmentName)} · ${esc(submission.signatureDate)}</p><p>${lines.join("<br/>")}</p>`
    );
  }

  if (submission.formType === "meal-prep-booking") {
    const weeks = submission.selectedWeeks
      .map((w) => {
        const lines = formatMealPrepWeekParts(w).map((line) => esc(line));
        return `<li><strong>${esc(w.rotationLabel)}</strong><br/>${lines.join("<br/>")}</li>`;
      })
      .join("");
    const totals = [
      `<p><strong>Estimated subtotal:</strong> $${submission.subtotal.toFixed(2)}</p>`,
      submission.salesTax != null
        ? `<p><strong>Estimated NJ sales tax (6.6%):</strong> $${submission.salesTax.toFixed(2)}</p>`
        : "",
      submission.estimatedTotal != null
        ? `<p><strong>Estimated total:</strong> $${submission.estimatedTotal.toFixed(2)}</p>`
        : "",
    ].join("");
    return wrap(
      subjectFor(submission),
      `<p><strong>Client:</strong> ${esc(submission.clientName)}<br/><strong>Contact:</strong> ${esc(submission.emailPhone)}</p><p><strong>Dietary:</strong><br/>${esc(submission.dietaryRestrictions)}</p><p><strong>Acknowledgment:</strong> ${esc(submission.acknowledgmentName)} · ${esc(submission.signatureDate)}</p><ul>${weeks}</ul>${totals}<p>Signature PNG attached.</p>`
    );
  }

  if (submission.formType === "meal-prep-custom-menu") {
    return wrap(
      subjectFor(submission),
      `<p><strong>Custom menu request</strong> (meal prep booking flow)</p><p><strong>${esc(submission.name)}</strong><br/>${esc(submission.email)}<br/>${esc(submission.phone)}</p><p><strong>What they would like:</strong><br/>${esc(submission.request)}</p>`
    );
  }

  if (submission.formType === "micro-catering-quote" || submission.formType === "supper-club-quote") {
    return wrap(
      subjectFor(submission),
      `<p><strong>${esc(submission.name)}</strong><br/>${esc(submission.email)}${submission.phone ? `<br/>${esc(submission.phone)}` : ""}</p><p>${esc(submission.details)}</p>`
    );
  }

  if (submission.formType === "contact") {
    return wrap(
      subjectFor(submission),
      `<p><strong>${esc(submission.name)}</strong><br/>${esc(submission.email)}${submission.phone ? `<br/>${esc(submission.phone)}` : ""}${submission.service ? `<br/>Service: ${esc(submission.service)}` : ""}${submission.referralSource ? `<br/>How they heard about us: ${esc(submission.referralSource)}` : ""}</p><p>${esc(submission.message)}</p>`
    );
  }

  if (submission.formType === "general-booking") {
    return wrap(
      subjectFor(submission),
      `<p><strong>${esc(submission.name)}</strong><br/>${esc(submission.emailPhone)}</p><p><strong>Service:</strong> ${esc(submission.service)}<br/><strong>Date:</strong> ${esc(submission.preferredDate)}</p><p>${esc(submission.message ?? "")}</p>`
    );
  }

  if (submission.formType === "supper-club-artist") {
    return wrap(
      subjectFor(submission),
      `<p><strong>${esc(submission.artistName)}</strong> · ${esc(submission.medium)} · ${esc(submission.location)}</p><p>${esc(submission.contact)}</p>${submission.socialMedia ? `<p>Social media: ${esc(submission.socialMedia)}</p>` : ""}<p>${esc(submission.whyJoin)}</p>`
    );
  }

  const _exhaustive: never = submission;
  return _exhaustive;
}

export async function sendContactEmail(
  cfg: ContactRuntimeConfig,
  submission: ContactSubmission
): Promise<{ ok: boolean; error?: string; resendEmailId?: string }> {
  if (!cfg.emailEnabled || !cfg.resendApiKey || !cfg.resendFromEmail) {
    return { ok: false, error: "Email not configured" };
  }

  const resend = new Resend(cfg.resendApiKey);
  const attachments =
    submission.formType === "meal-prep-booking" || submission.formType === "meal-prep-intake"
      ? [
          {
            filename: `signature-${submission.clientName.replace(/[^a-z0-9-_]/gi, "_")}.png`,
            content: parseSignatureBuffer(submission.signatureDataUrl),
          },
        ]
      : undefined;

  const replyTo = submitterReplyTo(submission);

  const { data, error } = await resend.emails.send({
    from: cfg.resendFromEmail,
    to: cfg.notifyEmail,
    ...(replyTo ? { replyTo } : {}),
    subject: subjectFor(submission),
    text: plainTextBody(submission),
    html: htmlBody(submission),
    attachments,
  });

  if (error) {
    console.error("[contact] Resend failed:", error.message);
    return { ok: false, error: error.message };
  }

  if (data?.id) {
    console.info("[contact] Resend sent", { formType: submission.formType, resendEmailId: data.id });
  }

  return { ok: true, resendEmailId: data?.id };
}
