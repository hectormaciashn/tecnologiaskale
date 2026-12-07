import type { Metadata } from "next";
import { site } from "./site";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} | ${site.tagline}`,
};

type Input = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Metadatos por página con canonical, Open Graph y Twitter coherentes. */
export function pageMetadata({ title, description, path, keywords }: Input): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}
