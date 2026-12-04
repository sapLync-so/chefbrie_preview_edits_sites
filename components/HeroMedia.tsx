"use client";

import Image from "next/image";
import { HeroVideo } from "@/components/HeroVideo";
import { focalCoverStyle, heroSupperClubReelFocal } from "@/lib/media-focal-points";

/** Letterbox-trimmed still; mp4 remains 406×720 — see `.hero-reel-cover` zoom on desktop. */
const POSTER = "/videos/supper-club-poster-cropped.jpg";

const heroStyle = focalCoverStyle(heroSupperClubReelFocal);

/**
 * Poster uses next/image (AVIF/WebP + responsive srcset). Video plays on top when supported.
 */
export function HeroMedia() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={POSTER}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={85}
        className="hero-reel-cover object-cover"
        style={heroStyle}
      />
      <HeroVideo
        className="hero-reel-cover absolute inset-0 h-full w-full object-cover"
        style={heroStyle}
        poster={POSTER}
      />
    </div>
  );
}
