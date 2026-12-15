import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "James Lim — Full-Stack Developer Portfolio",
    short_name: "James Lim",
    description:
      "Full-stack developer portfolio of James Lim Zhong Zhi — projects, experience, and skills in web development, AI, and mobile apps.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e0b1e",
    theme_color: "#0e0b1e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32",
        type: "image/x-icon",
      },
    ],
  };
}
