import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CHEF_BRIE_HOTPLATE_URL } from "@/lib/site-metadata";
import { cn } from "@/lib/utils";

type HotplateOrderButtonProps = {
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "outline" | "cream";
};

export function HotplateOrderButton({
  className,
  size = "lg",
  variant = "default",
}: HotplateOrderButtonProps) {
  return (
    <Button asChild size={size} variant={variant} className={cn(className)}>
      <a href={CHEF_BRIE_HOTPLATE_URL} target="_blank" rel="noopener noreferrer">
        View Weekly Menu &amp; Order
      </a>
    </Button>
  );
}