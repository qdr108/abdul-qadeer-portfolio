import { site, featured } from "./data";
export default function sitemap() {
  return [
    { url: site + "/" },
    ...featured.map((p) => ({ url: site + "/work/" + p.slug })),
  ];
}
