import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Padlok — Secure Escrow Payments",
};

/**
 * Open Graph and Twitter tags for a sub-page, so it describes itself instead
 * of inheriting the homepage's title, description and URL from the layout.
 */
export function pageSocialMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      locale: "en_GH",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
