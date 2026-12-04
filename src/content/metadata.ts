import type { Metadata } from "next";

import { configuredOrigin as configured } from "./site-origin";
export const origin = configured ? new URL(configured).origin : undefined;
if (configured && (configured.replace(/\/$/, "") !== origin || !origin?.startsWith("https://"))) {
  throw new Error("SITE_ORIGIN must be a bare HTTPS origin.");
}

export function pageMetadata(title: string, description: string, path: string, card: string): Metadata {
  const url = origin && new URL(path, origin).href;
  return {
    title: path === "/" ? { absolute: title } : title, description,
    ...(url && {alternates: {canonical: url}}),
    openGraph: {title, description, type:"website", url, images: origin ? [origin + "/share/" + card + ".png"] : []},
    icons: {icon:"/favicon.ico", apple:"/apple-touch-icon.png"},
  };
}
