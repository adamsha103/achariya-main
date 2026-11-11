import { getImageProps, type StaticImageData } from "next/image";

// CSS background-image for a photo, served through the Next.js image optimizer
// (resized and compressed) instead of the full-size original file.
// The browser picks the 1x or 2x copy for the screen through image-set().
export function bgImage(img: StaticImageData, width = 1280): string {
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
