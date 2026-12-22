import { siteUrl } from "./siteUrl.js";

export default function sitemap() {
  return [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
