# OiShii Me! Design System & Visual Specification

## 1. Core Philosophy
**"Juicy & Pop"** - A visual style that feels tactile, bouncy, and energetic.
- **Roundness**: Heavy use of `rounded-full` and `rounded-3xl` to convey friendliness.
- **Depth**: "Neo-Brutalism" inspired shadows (hard offsets) mixed with soft gradients to create 2.5D volume.
- **Motion**: Everything should react. Hover states scale up, active states press down.

## 2. Color Palette

### Primary Brand
- **Navy Pop**: `#1E3A8A` (Main Text, Borders, Primary Button Shadow)
- **Blueberry**: `#2563EB` (Primary Button Gradient Top)
- **Deep Sea**: `#172554` (Button Hard Shadow)

### Backgrounds
- **Canvas White**: `#FFFFFF` (Main Background)
- **Soft Cloud**: `#F3F4F6` (Input Background)
- **Lime Field**: `#D4F790` (Illustration Base)

### Accents
- **Sparkle Gold**: `#FCD34D`
- **Cream White**: `#FFFFFF` (Text Strokes, Highlights)

## 3. Typography
**Font Family**: `Noto Sans SC` (System Fallback)

| Element | Size | Weight | Line Height | Letter Spacing | Effect |
|---|---|---|---|---|---|
| **Hero Title** | 80px | 900 (Black) | 1.0 | -0.05em | Double Drop Shadow + Stroke |
| **Subtitle** | 20px | 700 (Bold) | 1.4 | 0.02em | Opacity 80% |
| **Button Text** | 22px | 900 (Black) | 1.0 | 0.02em | - |
| **Input Text** | 18px | 700 (Bold) | 1.0 | 0.01em | - |

## 4. Components & Layering (Z-Index)

### Level 1: Background
- `z-0`: Static Background Image
- `z-10`: Atmospheric textures (Noise, Gradients)

### Level 2: Midground (World)
- `z-20`: Rotating IP Character Ring
- `z-25`: Floating Decor (Clouds, Sparkles)

### Level 3: Foreground (UI)
- `z-30`: Hero Title & Subtitle
- `z-40`: Interactive Form (Input + Button)
- `z-50`: Foreground Blurs (Depth of Field effects)

## 5. Spacing System (8pt Grid)
- **Layout Padding**: `px-6` (24px)
- **Element Gap**: `gap-5` (20px) or `gap-8` (32px)
- **Vertical Rhythm**: `pt-20` (80px) for top breathing room.

## 6. Animation Guidelines
- **Hover**: Scale `1.05`, Duration `0.2s`, Ease `ease-out`.
- **Active (Click)**: Scale `0.98`, TranslateY `+6px`, Shadow `0px`.
- **Ambient**: Long duration (`8s+`) linear loops for rotation/floating.
