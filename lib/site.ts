import data from "./business.json";
import type { Metadata } from "next";
export const origin = "https://www.sunshineshuttlehawaii.com";
export const tel = "tel:+18087636200";
export const phone = "808-763-6200";
export function seo(path: string): Metadata {
  const m = data.meta.find((v) => v.path === path)!;
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: origin + path },
    openGraph: {
      title: m.title,
      description: m.description,
      type: "website",
      siteName: "Sunshine Shuttle Hawaii",
      url: origin + path,
      images: [
        { url: origin + "/waikiki.webp", alt: "Waikīkī coastline at sunset" },
      ],
    },
  };
}
