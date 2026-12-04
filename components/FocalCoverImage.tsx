import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";
import { focalCoverStyle, type FocalPosition } from "@/lib/media-focal-points";

type FocalCoverImageProps = Omit<ImageProps, "style"> & {
  focal: FocalPosition;
  /** Extra class names; `focal-cover` is always applied. */
  className?: string;
  style?: React.CSSProperties;
};

export function FocalCoverImage({ focal, className, style, ...props }: FocalCoverImageProps) {
  return (
    <Image
      {...props}
      className={cn("focal-cover object-cover", className)}
      style={{ ...focalCoverStyle(focal), ...style }}
    />
  );
}