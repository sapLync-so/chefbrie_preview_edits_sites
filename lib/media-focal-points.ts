import type { CSSProperties } from "react";

/**
 * Central object-position framing for object-cover media.
 * `mobile` applies below the lg breakpoint (< 1024px); `desktop` at lg and above.
 */
export type FocalPosition = {
  mobile: string;
  desktop?: string;
};

export function resolveFocalDesktop(focal: FocalPosition): string {
  return focal.desktop ?? focal.mobile;
}

/** CSS variables consumed by `.focal-cover` / `.hero-reel-cover` in globals.css */
export function focalCoverStyle(focal: FocalPosition): CSSProperties {
  return {
    ["--focal-pos-mobile" as string]: focal.mobile,
    ["--focal-pos-desktop" as string]: resolveFocalDesktop(focal),
  };
}

const GALLERY_DIR = "/images/chef-brie-gallery";

/** Gallery filenames → per-breakpoint framing */
export const galleryFocalByFile: Record<string, FocalPosition> = {
  "IMG_4444.jpg": {
    mobile: "top",
    // Wide frames crop guests on the right — anchor left-of-center on desktop.
    desktop: "38% top",
  },
  "IMG_4445.jpg": { mobile: "top", desktop: "top" },
  "IMG_4446.jpg": { mobile: "top", desktop: "top" },
  "IMG_4449.jpg": { mobile: "50% 15%", desktop: "50% 15%" },
  "IMG_4450.jpg": { mobile: "top", desktop: "top" },
  "IMG_4453.jpg": {
    mobile: "50% 28%",
    // Ultra-wide carousel: raise visible band to include faces above the torso crop.
    desktop: "50% 30%",
  },
  "IMG_4456-1.jpg": { mobile: "top", desktop: "top" },
  "IMG_4461.jpg": {
    mobile: "50% 25%",
    desktop: "50% 12%",
  },
};

export function focalForGalleryFile(file: string): FocalPosition {
  return galleryFocalByFile[file] ?? { mobile: "center", desktop: "center" };
}

export function focalForGallerySrc(src: string): FocalPosition {
  const file = src.replace(`${GALLERY_DIR}/`, "");
  return focalForGalleryFile(file);
}

/** 406×720 reel with ~top letterbox; cropped poster + per-breakpoint position */
export const heroSupperClubReelFocal: FocalPosition = {
  mobile: "center",
  desktop: "center",
};

/** Service card thumbnails on the home page */
export const serviceCardFocalByImage: Record<string, FocalPosition> = {
  [`${GALLERY_DIR}/IMG_4450.jpg`]: { mobile: "top", desktop: "top" },
  [`${GALLERY_DIR}/IMG_4446.jpg`]: { mobile: "top", desktop: "top" },
  "/videos/supper-club-poster-cropped.jpg": heroSupperClubReelFocal,
};

export function focalForServiceCardImage(src: string): FocalPosition {
  return (
    serviceCardFocalByImage[src] ??
    (src.startsWith(GALLERY_DIR) ? focalForGallerySrc(src) : { mobile: "center", desktop: "center" })
  );
}