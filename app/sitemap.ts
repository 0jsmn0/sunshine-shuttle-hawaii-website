import { origin } from "@/lib/site";
import data from "@/lib/business.json";
export const dynamic = "force-static";
export default function sitemap() {
  return data.meta.map((p) => ({ url: origin + p.path }));
}
