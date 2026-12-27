import { MenuExperience } from "@/components/MenuExperience";
import { PageShell } from "@/components/PageShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | Chef Brie",
  description: "2027 catering and brunch menus for micro-catering and events — Chef Brie, NJ & PA.",
};

export default function MenuPage() {
  return (
    <PageShell>
      <MenuExperience />
    </PageShell>
  );
}
