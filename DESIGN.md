# Design Brief: Gau Mata Ke Seva Ke Liye

## Overview
Sacred devotional donation platform for Hindu philanthropy. Warm, welcoming temple aesthetic with saffron, gold, and cream palette. Spiritual reverence balanced with accessibility.

## Tone & Differentiation
Warm reverent, welcoming — like entering a temple. Golden light pervades the interface. Soft, organic curves throughout; generous whitespace; no harsh elements.

## Color Palette

| Token | Light (L C H) | Dark (L C H) | Usage |
|-------|---|---|---|
| **Primary (Saffron)** | 0.62 0.22 48 | 0.75 0.25 45 | Main CTA, navigation, spiritual emphasis |
| **Accent (Gold)** | 0.72 0.18 82 | 0.80 0.20 80 | Highlights, donation buttons, accents |
| **Background** | 0.98 0.02 72 | 0.15 0.02 42 | Page background (warm cream/dark warm) |
| **Foreground** | 0.22 0.04 45 | 0.95 0.01 72 | Text (deep brown/cream) |
| **Border** | 0.92 0.08 48 | 0.28 0.08 48 | Soft saffron tint |
| **Muted** | 0.92 0.08 48 | 0.28 0.08 48 | Secondary surfaces |

## Typography
- **Display**: Fraunces (serif, 400–900 weight) — sacred, elegant, spiritual weight
- **Body**: Lora (serif, 400–700) — warm, highly readable, devotional
- **Mono**: GeistMono — clean fallback for QR, code-like elements
- **Scale**: Generous leading; hierarchy through weight + size, not just size

## Structural Zones
- **Header**: `bg-primary` with cream text; saffron border-b; elevated, reverent
- **Hero**: Full-width Krishna-cow image with overlay gradient (saffron to transparent); centered composition
- **Content**: `bg-background` (warm cream); cards use `bg-card` with soft gold shadow
- **Donation Grid**: 3-column grid of gold accent buttons with soft rounded corners, warm shadows
- **Footer**: `bg-muted/20` with saffron border-t; text-muted-foreground

## Component Patterns
- **Buttons**: Saffron primary (` bg-primary text-primary-foreground`), gold accent (`bg-accent text-accent-foreground`)
- **Cards**: Rounded corners (lg), soft shadow with warm tint, cream background
- **Inputs**: Soft border, cream background, focus ring in saffron
- **Badge**: Saffron pill badge for donation status

## Motion & Interaction
- Smooth transitions on all interactive elements (0.3s ease)
- Button hover: slight lift with shadow increase, text scale 1.05
- Modal entrance: fade-in + subtle scale from 0.95

## Constraints
- No harsh lines or sharp shadows
- Minimum 1.5 line-height for body text
- All text 16px+ for accessibility
- Contrast maintained in both light and dark modes
- No rainbow gradients; saffron-to-gold or cream-to-transparent only

## Signature Detail
Warm golden gradient accent on primary donation buttons; subtle saffron tint in borders and muted surfaces creates cohesive sacred aesthetic without overwhelming the interface.
