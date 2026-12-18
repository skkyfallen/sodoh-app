import {
  generateOgImage,
  ogImageAltText,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og-image";

export const alt = ogImageAltText;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return generateOgImage();
}
