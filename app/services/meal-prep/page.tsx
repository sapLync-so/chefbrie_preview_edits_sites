import { MealPrepPageContent } from "@/components/MealPrepPageContent";
import { PageShell } from "@/components/PageShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meal Prep | Chef Brie",
  description:
    "Complete the meal prep intake form, then order weekly chef-crafted meals on Hotplate. Pickup in Langhorne, PA and Princeton, NJ.",
};

export default function MealPrepPage() {
  return (
    <PageShell>
      <MealPrepPageContent />
    </PageShell>
  );
}