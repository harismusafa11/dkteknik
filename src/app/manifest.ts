import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_INFO.brandName} - ${SITE_INFO.tagline}`,
    short_name: SITE_INFO.brandName,
    description:
      "Spesialis jasa pemasangan penangkal petir standar SNI, sistem grounding uji Earth Tester, dan instalasi CCTV di Indonesia.",
    start_url: "/",
    display: "browser",
    background_color: "#f7f9fc",
    theme_color: "#001e48",
    lang: "id",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
