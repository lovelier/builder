import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const htmlToText = (() => {
  let tempDiv: HTMLDivElement | null = null;

  return function (html: string): string {
    if (!html) return "";

    if (!tempDiv) {
      tempDiv = document.createElement("div");
    }
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || "";
  };
})();
