"use client";

import NextImage, { type ImageProps } from "next/image";
import { cloudinaryLoader, isCloudinary } from "@/lib/cloudinaryLoader";

// The address inside any kind of picture source: a plain link, or an imported or listed picture ({ src, width, height })
const srcOf = (src: ImageProps["src"]) => (typeof src === "string" ? src : "default" in src ? src.default.src : src.src);

// next/image, except that pictures kept in Cloudinary load straight from Cloudinary (resized there),
// so they do not use Vercel's image resizing allowance. Pictures kept in the project are unchanged.
export default function Image(props: ImageProps) {
  return isCloudinary(srcOf(props.src)) ? <NextImage loader={cloudinaryLoader} {...props} /> : <NextImage {...props} />;
}
