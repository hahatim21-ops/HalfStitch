import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function safeSession<T = string>(key: string, value?: string): T | null {
  try {
    if (typeof window === "undefined") return null;
    if (value === undefined) return window.sessionStorage.getItem(key) as T | null;
    window.sessionStorage.setItem(key, value);
    return value as T;
  } catch {
    return null;
  }
}

export function safeLocal(key: string, value?: string): string | null {
  try {
    if (typeof window === "undefined") return null;
    if (value === undefined) return window.localStorage.getItem(key);
    window.localStorage.setItem(key, value);
    return value;
  } catch {
    return null;
  }
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
