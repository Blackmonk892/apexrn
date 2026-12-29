import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://apexrn.pages.dev"
).replace(/\/+$/, "");

export function pageMetadata(path: string, title: string, description?: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "ApexRN",
      url,
      title,
      description,
      images: [{ url: `${SITE_URL}/landing/showcase-light.png`, alt: "ApexRN components in a React Native screen" }],
    },
    twitter: { card: "summary_large_image" },
  };
}
