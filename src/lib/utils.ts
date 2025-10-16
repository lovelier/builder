import { clsx, type ClassValue } from "clsx";
import { CSSProperties } from "react";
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

// 将CSS属性对象转换为CSS文本
export const cssToText = (cssObj: CSSProperties): string => {
  return Object.entries(cssObj)
    .map(([key, value]) => `${key}: ${value}`)
    .join("; ");
};
