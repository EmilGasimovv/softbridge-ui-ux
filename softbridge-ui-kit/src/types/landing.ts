export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  badge?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl?: string;
  imageAlt?: string;
  highlights?: { label: string; value: string }[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName?: "droplets" | "flame" | "users" | "trees" | "clock" | "sparkles";
  tag?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  description?: string;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price?: number | string;
  priceNote?: string;
  badge?: string;
  portion?: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption?: string;
  imageUrl?: string;
  aspect?: "square" | "wide" | "tall";
}

export interface ContactInfo {
  brandName: string;
  tagline?: string;
  address: string;
  city: string;
  directionsNote?: string;
  workingHours: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappPhone: string;
  whatsappDefaultMessage: string;
  instagramHandle?: string;
  instagramUrl?: string;
  mapEmbedUrl?: string;
  mapExternalUrl?: string;
}
