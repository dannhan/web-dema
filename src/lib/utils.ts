import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { parseHTML } from "linkedom";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function extractTitleFromHTML(html: string): string {
  const { document } = parseHTML(html);
  const h1 = document.querySelector("h1");
  return h1?.textContent?.trim() || "Untitled";
}
