"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { InquiryDialog } from "@/components/InquiryDialog";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { brunchMenu, cateringMenu, type MenuItem, type MenuSection } from "@/data/menus";
import { extractDietaryTags } from "@/lib/menu-utils";
import { cn } from "@/lib/utils";

type MenuView = "catering" | "brunch";
type CategoryFilter = "all" | string;

const quoteFields = [
  { id: "name", label: "Your name", required: true },
  { id: "email", label: "Email", type: "email" as const, required: true },
  { id: "phone", label: "Phone", type: "tel" as const },
  {
    id: "details",
    label: "Tell us about your event",
    type: "textarea" as const,
    required: true,
    rows: 5,
    placeholder: "Guest count, date, venue, menu ideas, dietary needs…",
  },
];

function MenuSections({
  menu,
  cateringFilter,
  dietaryOnly,
}: {
  menu: { sections: MenuSection[]; customItemsNote?: string; minimumsNote?: string };
  cateringFilter: CategoryFilter;
  dietaryOnly: "all" | "V" | "GFO";
}) {
  const filteredSections = useMemo(() => {
    let sections = menu.sections;
    if (cateringFilter !== "all") {
      sections = sections.filter((s) => s.id === cateringFilter);
    }
    if (dietaryOnly === "all") return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const { tags } = extractDietaryTags(item.name);
          return tags.includes(dietaryOnly);
        }),
      }))
      .filter((s) => s.items.length > 0);
  }, [menu.sections, cateringFilter, dietaryOnly]);

  return (
    <>
    <div className="mt-12 grid gap-10 lg:grid-cols-2">
      {filteredSections.map((section) => (
        <div
          key={section.id}
          className={cn(
            "rounded-lg border border-gold/30 bg-cream-muted p-6",
            section.id === "charcuterie" && "lg:col-span-2"
          )}
        >
          <h3 className="mb-4 text-center font-sans text-sm uppercase tracking-[0.25em]">
            {section.title}
            {section.footerNote ? (
              <span className="mt-1 block text-xs normal-case tracking-normal">{section.footerNote}</span>
            ) : null}
          </h3>
          {section.id === "sides" || section.id === "brunch-sides" ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-serif text-sm">
              {section.items.map((item) => (
                <p key={item.name}>{item.name}</p>
              ))}
            </div>
          ) : (
            <ul className="space-y-4 font-serif text-sm">
              {section.items.map((item: MenuItem) => {
                const { cleanName, tags } = extractDietaryTags(item.name);
                return (
                  <li key={item.name} className="border-b border-gold/15 pb-3 last:border-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <span className="min-w-0 flex-1">{cleanName}</span>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {tags.map((t) => (
                          <Badge key={t} variant="dietary">
                            {t}
                          </Badge>
                        ))}
                        {item.price ? (
                          <Badge variant="price" className="border-gold/30 bg-gold/15 text-ink-cream">
                            {item.price}
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                    {item.note ? <p className="mt-1 text-xs italic text-ink-cream/65">{item.note}</p> : null}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ))}
    </div>

    {menu.customItemsNote ? (
      <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-sm italic text-ink-cream/70">
        {menu.customItemsNote}
      </p>
    ) : null}
    {menu.minimumsNote ? (
      <p className="mx-auto mt-4 max-w-2xl text-center font-sans text-xs text-ink-cream/60">{menu.minimumsNote}</p>
    ) : null}
    </>
  );
}

export function MenuExperience() {
  const [view, setView] = useState<MenuView>("catering");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [dietaryOnly, setDietaryOnly] = useState<"all" | "V" | "GFO">("all");

  const activeMenu = view === "catering" ? cateringMenu : brunchMenu;

  return (
    <div className="pb-16">
      <div className="px-5 pb-12">
        <Reveal className="mx-auto max-w-6xl text-center">
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold">Menus</p>
          <h1 className="mt-2 text-4xl font-light md:text-5xl">
            Seasonal <span className="italic text-gold">offerings</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm text-ink/55">
            2027 catering and brunch menus for micro-catering and events. Filter by category and dietary tags.
          </p>
        </Reveal>

        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-2">
          {(
            [
              { id: "catering" as const, label: "Catering menu" },
              { id: "brunch" as const, label: "Brunch menu" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setView(tab.id);
                setCategoryFilter("all");
              }}
              className={cn(
                "rounded-full border px-5 py-2.5 font-sans text-xs uppercase tracking-[0.15em] transition-colors",
                view === tab.id ? "border-gold bg-gold/15 text-gold" : "border-border text-ink/55 hover:border-gold/40"
              )}
              aria-pressed={view === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <section id="catering" className="scroll-mt-28 bg-cream px-5 py-16 text-ink-cream">
        <div className="mx-auto max-w-6xl">
          <header className="text-center">
            <p className="font-serif text-sm italic">Chef BRIE</p>
            <h2 className="mt-2 text-2xl uppercase tracking-[0.2em]">{activeMenu.title}</h2>
            <p className="mt-4 font-sans text-sm">{activeMenu.legend}</p>
            <p className="mx-auto mt-3 max-w-2xl font-sans text-xs leading-relaxed text-ink-cream/70">
              {activeMenu.headerNote}
            </p>
            <a
              href={activeMenu.pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-sans text-xs uppercase tracking-[0.2em] text-gold underline-offset-2 hover:underline"
            >
              Download PDF
            </a>
          </header>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={cn(
                "rounded-full border px-4 py-2 font-sans text-[11px] uppercase tracking-wider",
                categoryFilter === "all" ? "border-gold bg-gold/15" : "border-ink-cream/20"
              )}
            >
              All categories
            </button>
            {activeMenu.sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setCategoryFilter(section.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-sans text-[11px] uppercase tracking-wider",
                  categoryFilter === section.id ? "border-gold bg-gold/15" : "border-ink-cream/20"
                )}
              >
                {section.title}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {(["all", "V", "GFO"] as const).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setDietaryOnly(tag)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-sans text-[10px] uppercase tracking-wider",
                  dietaryOnly === tag ? "border-emerald-800 bg-emerald-950/10" : "border-ink-cream/15"
                )}
              >
                {tag === "all" ? "All diets" : tag}
              </button>
            ))}
          </div>

          <MenuSections menu={activeMenu} cateringFilter={categoryFilter} dietaryOnly={dietaryOnly} />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <InquiryDialog
              triggerLabel="Request a quote"
              triggerVariant="default"
              title="Request a catering quote"
              description="Describe your event and Chef Brie will follow up with pricing and availability."
              formType="micro-catering-quote"
              fields={quoteFields}
            />
            <Button asChild variant="outline" className="border-ink-cream/30 text-ink-cream hover:border-gold hover:text-gold">
              <Link href="/services/micro-catering">Explore micro-catering</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}