# SoftBridge UI Kit (`v1.0.0`)

`dukkan.az` tərzində təmiz kart arxitekturası, geniş boşluqlar və mobil-first yanaşma ilə qurulmuş təkrar istifadə olunan React + TypeScript + Tailwind CSS UI bazası.

## Qovluq Strukturu
```text
softbridge-ui-kit/
├── CLAUDE.md                        # Claude Code və Claude Project üçün dizayn qaydaları
├── package.json
├── tsconfig.json
└── src/
    ├── styles/
    │   └── tokens.css               # Rəng, radius və tipografiya CSS dəyişənləri
    ├── lib/
    │   └── utils.ts                 # cn(), buildWhatsAppUrl(), formatPrice()
    ├── types/
    │   └── landing.ts               # Bütün bölmələr üçün ortaq TypeScript tipləri
    ├── components/
    │   ├── ui/                      # Baza UI komponentləri
    │   │   ├── badge.tsx
    │   │   ├── button.tsx
    │   │   ├── card.tsx
    │   │   ├── modal.tsx
    │   │   ├── section.tsx
    │   │   └── tabs.tsx
    │   └── sections/                # Hazır landing page blokları
    │       ├── navbar.tsx
    │       ├── hero.tsx
    │       ├── feature-grid.tsx
    │       ├── menu-showcase.tsx
    │       ├── gallery-grid.tsx
    │       ├── contact-section.tsx
    │       └── footer.tsx
    ├── data/
    │   └── soyuqbulaq.example.ts    # Nümunə restoran datası (soyuqbulaq_qabala)
    └── examples/
        └── RestaurantLanding.tsx    # Bütün bölmələri birləşdirən tam səhifə nümunəsi
```

## Quraşdırma
```bash
npm install
```
