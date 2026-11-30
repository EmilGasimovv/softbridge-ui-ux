import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const cleanPhone = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${cleanPhone}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formatPrice(
  price?: number | string,
  currency = "AZN",
  fallbackLabel = "Mövsümə görə"
): string {
  if (price === undefined || price === null || price === "") {
    return fallbackLabel;
  }
  if (typeof price === "number") {
    return `${price.toFixed(price % 1 === 0 ? 0 : 2)} ${currency}`;
  }
  return price;
}
