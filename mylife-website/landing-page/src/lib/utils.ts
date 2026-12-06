import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines conditional class names and resolves
 * conflicting Tailwind CSS classes.
 *
 * Example:
 * cn("px-4 py-2", isActive && "bg-brand", "px-6")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
