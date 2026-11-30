import type { ImageLoaderProps } from "next/image";

// The school's own Cloudinary account: pictures stored there are resized by Cloudinary, not by Vercel
export const CLOUDINARY_BASE = "https://res.cloudinary.com/y2q2jsq0/image/upload/";

export const isCloudinary = (src: unknown): src is string => typeof src === "string" && src.startsWith(CLOUDINARY_BASE);

// Asks Cloudinary for the width the screen needs, in the best format for the browser, never larger than the original
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps) {
  const options = ["f_auto", quality ? `q_${quality}` : "q_auto", "c_limit", `w_${width}`].join(",");
  return `${CLOUDINARY_BASE}${options}/${src.slice(CLOUDINARY_BASE.length)}`;
}
