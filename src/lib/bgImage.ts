import { getImageProps, type StaticImageData } from "next/image";
import { cloudinaryLoader, isCloudinary } from "@/lib/cloudinaryLoader";

// CSS background-image for a photo, resized and compressed instead of the full-size original file:
// by Cloudinary for pictures kept there, otherwise by the Next.js image optimizer.
// The browser picks the 1x or 2x copy for the screen through image-set().
export function bgImage(img: StaticImageData, width = 1280): string {
  if (isCloudinary(img.src)) {
    return `image-set(url("${cloudinaryLoader({ src: img.src, width })}") 1x, url("${cloudinaryLoader({ src: img.src, width: width * 2 })}") 2x)`;
  }
  const {
    props: { srcSet = "" },
  } = getImageProps({ src: img, alt: "", width, height: Math.round((img.height * width) / img.width) });
  const set = srcSet
    .split(", ")
    .map((entry) => {
      const [url, dpi] = entry.split(" ");
      return `url("${url}") ${dpi}`;
    })
    .join(", ");
  return `image-set(${set})`;
}
