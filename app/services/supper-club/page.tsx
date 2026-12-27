import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { PageShell } from "@/components/PageShell";
import { InquiryDialog } from "@/components/InquiryDialog";
import { focalCoverStyle, heroSupperClubReelFocal } from "@/lib/media-focal-points";
import type { Metadata } from "next";

const artistFields = [
  { id: "artistName", label: "Artist name", required: true },
  { id: "medium", label: "Medium", required: true, placeholder: "Painting, photography, music…" },
  { id: "location", label: "Location", required: true },
  { id: "contact", label: "Contact info (email / phone)", required: true },
  {
    id: "socialMedia",
    label: "Social media handles",
    required: true,
    placeholder: "@instagram, TikTok, portfolio URL…",
  },
  {
    id: "whyJoin",
    label: "Why do you want to join?",
    type: "textarea" as const,
    required: true,
    rows: 4,
  },
];

const quoteFields = [
  { id: "name", label: "Your name", required: true },
  { id: "email", label: "Email", type: "email" as const, required: true },
  { id: "phone", label: "Phone", type: "tel" as const },
  {
    id: "details",
    label: "Tell us about your experience",
    type: "textarea" as const,
    required: true,
    rows: 5,
    placeholder: "Date idea, guest count, venue preferences, dietary needs…",
  },
];

export const metadata: Metadata = {
  title: "Brie's Supper Club | Chef Brie",
  description:
    "An immersive multi-course supper club experience — curated venues, storytelling, and unforgettable evenings in NJ & PA.",
};

export default function SupperClubPage() {
  return (
    <PageShell>
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-bg">
          <video
            className="hero-reel-cover h-full w-full object-cover opacity-95 motion-reduce:opacity-100"
            style={focalCoverStyle(heroSupperClubReelFocal)}
            autoPlay
            muted
            loop
            playsInline
            poster="/videos/supper-club-poster-cropped.jpg"
            preload="metadata"
          >
            <source src="/videos/supper-club-reel-cropped.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/25" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(13_13_13/0.5)_100%)]" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-32">
          <Reveal>
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.35em] text-gold">Brie&apos;s Supper Club</p>
            <h1 className="text-4xl font-light leading-tight md:text-6xl">
              The full <span className="italic text-gold">chef experience</span>
            </h1>
            <p className="mt-4 max-w-xl font-sans text-lg font-light text-ink/80">
              Multiple courses. A breathtaking venue. People, plates, and atmosphere woven into one unforgettable evening.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <InquiryDialog
                triggerLabel="Artist application"
                triggerVariant="default"
                title="Artist application"
                description="Apply to showcase your work at an upcoming Brie's Supper Club evening."
                formType="supper-club-artist"
                fields={artistFields}
              />
              <InquiryDialog
                triggerLabel="Request a quote"
                triggerVariant="outline"
                title="Request a quote"
                description="Interested in booking a chef-curated supper club experience? Tell Chef Brie about your vision."
                formType="supper-club-quote"
                fields={quoteFields}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <div className="relative mb-12 aspect-[4/3] overflow-hidden rounded-lg border border-border shadow-soft md:aspect-[16/10]">
            <Image
              src="/images/supper-club-plated-food.jpeg"
              alt="Chef Brie plating braised short ribs and potato gratin for a supper club service"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-center"
              priority
            />
          </div>
          <div className="space-y-6 font-sans text-base font-light leading-relaxed text-ink/75">
            <p>
              Brie&apos;s Supper Club is an immersive, restaurant-quality pop-up — not a typical reservation, but a
              curated gathering. Each event features a multi-course menu, intentional pacing, and a setting chosen to
              match the story of the meal.
            </p>
            <p>
              Some chefs pair wine with dishes. Chef Brie pairs people, plates, and atmosphere — so every seat at the
              table feels part of something larger than dinner.
            </p>
            <p>
              Follow along on social for upcoming dates and venues. When seats open, they go quickly — reach out for
              artist applications or private experience quotes using the buttons above.
            </p>
          </div>
        </Reveal>
      </article>
    </PageShell>
  );
}