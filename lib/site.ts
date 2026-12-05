import data from "./business.json";
import type { Metadata } from "next";
export const origin = "https://www.sunshineshuttlehawaii.com";
export const smsNumber = "+18087636200";
export const sms = "sms:" + smsNumber;
export const phone = "808-763-6200";
export function smsWithBody(body: string) {
  return `${sms}?&body=${encodeURIComponent(body)}`;
}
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
        {
          url: origin + "/hero-sienna.webp",
          alt: "Sunshine Shuttle Toyota Sienna on Kalākaua Avenue with Diamond Head",
        },
      ],
    },
  };
}
