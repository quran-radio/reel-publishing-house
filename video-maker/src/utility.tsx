import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: Array<string | object>) {
  return twMerge(clsx(inputs));
}
