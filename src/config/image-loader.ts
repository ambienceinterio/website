import type { ImageLoaderProps } from 'next/image';

const catalogueSizes = [480, 768, 1280, 1600];
const factorySizes = [480, 768, 1280, 1920];

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const catalogue = /^\/images\/catalogue\/(\d+)-1600\.webp$/.exec(src);
  if (catalogue) {
    const size = catalogueSizes.find((item) => item >= width) ?? 1600;
    return `/images/catalogue/${catalogue[1]}-${size}.webp`;
  }
  if (src === '/images/hero-poster.webp') {
    const size = factorySizes.find((item) => item >= width) ?? 1920;
    return `/images/factory-${size}.webp`;
  }
  if (src === '/images/ambience-logo.png') {
    const size = [56, 112, 224].find((item) => item >= width) ?? 224;
    return `/images/ambience-logo-${size}.webp`;
  }
  return src;
}
