import type { FocalPosition } from "@/lib/media-focal-points";
import { focalForGalleryFile } from "@/lib/media-focal-points";

export type GallerySlide = {
  src: string;
  alt: string;
  /** Overrides centralized `galleryFocalByFile` when set */
  focal?: FocalPosition;
};

export type HomeGalleryImage = {
  file: string;
  focal?: FocalPosition;
};

/** Home page `#gallery` carousel (excludes IMG_4461 — head crop in wide frames) */
export const homeGalleryImages: HomeGalleryImage[] = [
  { file: "IMG_4444.jpg" },
  { file: "IMG_4445.jpg" },
  { file: "IMG_4446.jpg" },
  { file: "IMG_4449.jpg" },
  { file: "IMG_4450.jpg" },
  { file: "IMG_4453.jpg" },
  { file: "IMG_4456-1.jpg" },
];

export function focalForHomeGalleryImage(img: HomeGalleryImage): FocalPosition {
  return img.focal ?? focalForGalleryFile(img.file);
}

export function focalForSlide(slide: GallerySlide): FocalPosition {
  return slide.focal ?? focalForGalleryFile(slide.src.split("/").pop() ?? "");
}

/** Supper Club page carousel (poster is video hero only, not duplicated here) */
export const supperClubGallerySlides: GallerySlide[] = [
  {
    src: "/images/chef-brie-gallery/IMG_4444.jpg",
    alt: "Plated supper club course with refined presentation",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4445.jpg",
    alt: "Chef Brie supper club table setting and ambiance",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4446.jpg",
    alt: "Multi-course dish served at a supper club event",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4449.jpg",
    alt: "Supper club dining experience with guests and courses",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4450.jpg",
    alt: "Artfully plated entrée at Chef Brie supper club",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4453.jpg",
    alt: "Shared table atmosphere at a curated supper club evening",
  },
  {
    src: "/images/chef-brie-gallery/IMG_4456-1.jpg",
    alt: "Chef Brie service moment during a multi-course pop-up",
  },
];