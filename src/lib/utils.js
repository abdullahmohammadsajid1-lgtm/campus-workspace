import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind class গুলো merge করার helper (shadcn/ui এর স্ট্যান্ডার্ড)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(n) {
  return `৳${Number(n).toLocaleString("en-US")}`;
}
