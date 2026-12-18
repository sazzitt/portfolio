import type { Metadata } from "next";

/**
 * Canonical production URL verified via live DNS/HTTP check:
 * https://sajit.xyz returns 308 -> https://www.sajit.xyz/ (200 OK).
 */
export const SITE_URL = "https://www.sajit.xyz";
export const SITE_NAME = "Sajit Thakur";
export const AUTHOR_FULL_NAME = "Thakur Sajit Sanjay";
export const AUTHOR_ROLE =
  "BE Computer Engineering (AI & ML) Student & Aspiring AI Engineer";

export const SOCIAL_LINKS = {
  github: "https://github.com/sazzitt",
  linkedin: "https://www.linkedin.com/in/sajit-thakur-46a229385/",
  instagram: "https://www.instagram.com/sazzitt",
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-portrait.jpg",
}: PageMetaInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    title,
    description,
    keywords: [
      "Sajit Thakur",
      "Sajit Thakur Portfolio",
      "Sajit Developer",
      "Sajit AI ML Developer",
      "Sajit Thakur GitHub",
      "Computer Science Engineering Student",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: fullUrl,
      siteName: `${SITE_NAME} Portfolio`,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}
