# Visual Design Specification: OiShii Me! Test Homepage

## 1. Design Philosophy
- **Core Concept**: "Playful Premium" (Fun but High Quality)
- **Keywords**: Soft, Delicious, Vibrant, Rounded, Immersive
- **Target Audience**: Gen Z & Young Millennials

## 2. Typography System
| Level | Element | Font | Size | Weight | Line Height | Color | Style |
|---|---|---|---|---|---|---|---|
| **H1** | Brand Logo | Noto Sans SC | 24px | 900 (Black) | 1.0 | #047857 | Tracking-tight |
| **Display** | Hero Title (CN) | Noto Sans SC | 48px | 800 (ExtraBold) | 1.2 | #1F2937 | - |
| **Display** | Hero Subtitle (EN) | Noto Sans SC | 40px | 900 (Black) | 1.1 | #059669 | Gradient Fill |
| **Body** | Description | Noto Sans SC | 16px | 500 (Medium) | 1.6 | #6B7280 | - |
| **UI** | CTA Button | Noto Sans SC | 18px | 700 (Bold) | 1.0 | #FFFFFF | Wide spacing |

## 3. Color Palette
### Primary
- **Lime Base**: `#D9F99D` (Background Field)
- **Deep Navy**: `#1E3A8A` (Primary Action)
- **Emerald**: `#10B981` (Accents/Logo)

### Secondary (Scenery)
- **Hill Light**: `#E9FBC0`
- **Hill Medium**: `#C5F275`
- **Hill Shadow**: `#A3D95B`

### Neutrals
- **Surface**: `#FFFFFF` (Header/Sky)
- **Text Main**: `#1F2937`
- **Text Muted**: `#6B7280`

## 4. Components & Layout
### Header
- **Height**: 72px
- **Style**: Minimal, sticky, backdrop-blur support (future-proof).
- **Shadow**: None (clean flat) or very subtle `shadow-sm`.

### Hero Section (Input & CTA)
- **Container**: Max-width 360px.
- **Input**:
    - Height: 56px
    - Radius: `rounded-2xl`
    - Bg: `#F9FAFB`
    - Focus: Ring 2px `#1E3A8A`
- **Button**:
    - Height: 56px
    - Radius: `rounded-2xl`
    - Shadow: `shadow-xl` + `shadow-blue-900/20`
    - Effect: Transform translateY on hover.

### Illustration Area
- **Composition**: "Stage" layout. Characters centered on a green field.
- **Depth**: 3 Layers (Foreground Characters, Mid-ground Hills, Background Sky).
- **Texture**: Soft gradients on hills to create volume (not just flat colors).

## 5. Motion & Interaction
- **Entrance**: Staggered fade-up for text elements.
- **Ambient**: Characters floating/rotating gently (Breathable motion).
- **Interactive**: Hover states on buttons (Scale 1.02).

## 6. Resolution Support
- **Mobile**: Stacked layout, simplified background.
- **Desktop (1080p+)**: Centered content, max-width constraints to prevent stretching.
