# SoftBridge UI Kit & Landing Page Design System

## Purpose
This repository provides reusable, production-ready UI primitives and section blocks (`dukkan.az`-inspired clean card architecture, generous whitespace, mobile-first layout) for fast client landing pages and catalog websites.

## Tech Stack
- React + TypeScript + Tailwind CSS
- `lucide-react` for icons
- `clsx` + `tailwind-merge` via `src/lib/utils.ts`
- WhatsApp deep links (`buildWhatsAppUrl`) for zero-backend booking/inquiries

## Design Tokens (Default Eco/Restaurant Theme)
- Background: `var(--sb-bg, #FAF9F6)`
- Surface: `var(--sb-surface, #FFFFFF)`
- Muted Surface: `var(--sb-surface-muted, #F3F1EC)`
- Primary: `var(--sb-primary, #1B4332)`
- Accent: `var(--sb-accent, #B4652E)`
- Text Primary: `var(--sb-text, #18181B)`
- Text Secondary: `var(--sb-text-muted, #52525B)`

## Rules for AI Agents
1. Never hardcode client copy inside UI or section components; pass typed data objects from `src/data/`.
2. Reuse `src/components/ui/*` primitives (`Button`, `Card`, `Badge`, `Tabs`, `Modal`) across all sections.
3. Keep all interactive elements mobile-friendly (min 44px touch targets) and accessible.
