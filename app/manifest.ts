import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akshay Maru — Senior Creative AI Developer",
    short_name: "Akshay Maru",
    description: "Senior creative AI developer. Six years shipping AI products, from enterprise assistants to 3D worlds.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf6",
    theme_color: "#fffdf6",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
