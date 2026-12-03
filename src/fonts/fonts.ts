import localFont from "next/font/local";

export const display = localFont({
  src: "./space-grotesk.woff2", variable: "--face-display", weight: "300 700", display: "swap",
});

export const body = localFont({
  src: "./inter.woff2", variable: "--face-body", weight: "100 900", display: "swap",
});

export const mono = localFont({
  src: "./jetbrains-mono.woff2", variable: "--face-mono", weight: "100 800", display: "swap", preload: false,
});
