import { redirect } from "next/navigation";

/** Legacy demo booking URL — redirects to the live meal prep intake + Hotplate flow. */
export default function DemoBookPage() {
  redirect("/services/meal-prep");
}