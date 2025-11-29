# KIFZLDEV AURORA PANEL 2025 - Design Guidelines

## Design Approach
Platform ini pakai **Reference-Based Approach** dengan inspirasi dari Linear (clean futuristic), Vercel (premium tech feel), dan Discord (gaming/community vibe), tapi dengan identitas neon futuristik yang khas.

## Core Visual Identity

**Tema Utama**: Futuristic Neon Aurora
- Neon purple (#a855f7, #c084fc) & cyan (#06b6d4, #22d3ee) sebagai accent colors
- Glassmorphism effect (backdrop-blur + semi-transparent backgrounds)
- Dark base dengan gradient aurora animations
- Premium tech aesthetic dengan robot illustrations

## Typography System

**Font Families**:
- Primary: Inter atau Poppins (via Google Fonts) - untuk UI elements
- Headings: Space Grotesk atau Orbitron - untuk futuristic feel
- Code/Technical: JetBrains Mono - untuk API docs & developer sections

**Hierarchy**:
- Hero Headlines: text-5xl md:text-7xl, font-bold, line-height tight
- Section Titles: text-3xl md:text-4xl, font-semibold
- Subsections: text-xl md:text-2xl, font-medium
- Body Text: text-base md:text-lg, line-height relaxed
- Small Text/Labels: text-sm, uppercase tracking-wide untuk labels

## Spacing System

Gunakan Tailwind units: **4, 6, 8, 12, 16, 20, 24, 32**
- Component internal: p-6, gap-4
- Section padding vertical: py-16 md:py-24 lg:py-32
- Section padding horizontal: px-6 md:px-12 lg:px-16
- Grid gaps: gap-6 md:gap-8
- Between sections: space-y-16 md:space-y-24

## Layout Structure

### Landing Page (Multi-Section):

1. **Hero Section** (h-screen atau min-h-[600px]):
   - Full-width aurora animated background
   - Logo robot neon (kiri atas)
   - Menu titik 3 ⋮ (kanan atas, fixed)
   - Center: Hero text + 2 CTA buttons (Mulai Sekarang + Login)
   - Gradient overlay untuk readability

2. **Features Grid Section**:
   - Container max-w-7xl
   - Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
   - 6 feature cards dengan glass effect
   - Icon (neon glow) + Title + Description

3. **Platform Explanation Section**:
   - max-w-4xl centered prose
   - Alternating layout: text-left dengan ilustrasi robot (kanan), lalu flip
   - 4-5 sub-sections: Apa itu Aurora, Kenapa KIFZLDEV, Keamanan, Engine V1/V2, Teknologi

4. **CTA Section**:
   - Full-width dengan gradient background
   - Center-aligned text + button "Coba Sekarang - Gratis"

5. **Footer Global**:
   - Full-width, backdrop-blur, border-top neon glow
   - "Powered by KIFZLDEV⚡🚀" centered, text-glow effect

### Internal Pages Layout:

**Header Universal** (semua pages):
- Logo kiri, Menu ⋮ kanan, backdrop-blur sticky top
- Height: h-16 md:h-20

**Content Wrapper**:
- max-w-6xl mx-auto px-6
- min-h-screen dengan padding-bottom untuk footer

**Back Button**: Selalu kiri atas content area, glass button dengan arrow

## Component Library

### Cards (Glass Effect):
- backdrop-blur-xl, bg-white/10 atau bg-black/20
- border border-white/20 atau border-purple-500/30
- rounded-2xl, p-6 md:p-8
- hover: scale-105 transition, glow border

### Buttons:
- **Primary CTA**: bg-gradient neon (purple→cyan), rounded-full, px-8 py-4, font-semibold, shadow-neon, hover:shadow-neon-lg
- **Secondary**: glass effect, border-neon, px-6 py-3
- **Icon Buttons**: backdrop-blur, rounded-lg, p-3, hover:bg-white/10

### Menu Titik 3 (⋮):
- Fixed top-right
- Dropdown: backdrop-blur-2xl, border-neon, rounded-xl
- 14+ items, hover:bg-white/10, smooth transitions
- Dividers antar kategori menu

### Forms:
- Input fields: backdrop-blur, border-neon, rounded-lg, px-4 py-3, focus:border-cyan-400 glow
- Labels: text-sm uppercase tracking-wide, mb-2
- Submit buttons: full-width primary style

### Accordions (FAQ, Panduan):
- Glass container, border-neon subtle
- Header: flex justify-between, p-4, hover:bg-white/5
- Icon chevron dengan rotation animation
- Content: p-4 pt-0, animate-slide-down

### Pricing Cards:
- Grid 3 atau 4 columns pada desktop
- Highlighted card (Popular): border-2 border-cyan-400, scale-105
- List features dengan checkmark icons
- CTA button per card

### Modal/Overlay (OTP, Validasi):
- Full-screen backdrop-blur dengan bg-black/50
- Center modal: glass effect, max-w-md, rounded-2xl, p-8
- Close icon kanan atas

## Page-Specific Guidelines

**Dashboard (User/Admin)**:
- Sidebar (optional) atau top tabs untuk navigasi
- Stats cards dalam grid (2 atau 4 columns)
- Table untuk daftar bot: glass container, alternating row bg, hover highlight
- Status badges: inline-flex, rounded-full, px-3 py-1, text-xs, dengan dot indicator

**Dokumentasi/Developer API**:
- Sidebar navigation (sticky)
- Code blocks: JetBrains Mono, bg-black/90, syntax highlighting, copy button
- Two-column layout desktop: docs kiri, code examples kanan

**Tentang Kami**:
- Hero section dengan robot illustration besar
- Timeline atau grid untuk visi/misi/tim
- Ilustrasi robot tanpa foto orang

## Animations (Minimal, Strategic)

1. Aurora background: subtle gradient animation (slow, 20s loop)
2. Hero text: fade-in-up on load
3. Cards: hover scale + glow transition
4. Menu dropdown: slide-down dengan opacity
5. Page transitions: fade 200ms
6. Loading states: skeleton screens dengan shimmer glass effect

NO complex scroll-triggered animations - fokus performa.

## Images

**Hero Section**: Large abstract neon aurora/gradient background (generative pattern)
**Robot Illustrations**: SVG atau PNG, neon outline style, scattered across Tentang/Features sections
**No user photos** - hanya ilustrasi robot/tech
**Icons**: Heroicons via CDN, dengan neon glow filter

## Responsive Breakpoints

- Mobile: base (< 768px) - single column, stacked layout
- Tablet: md (768px+) - 2 columns untuk grids
- Desktop: lg (1024px+) - 3-4 columns, full layouts
- Wide: xl (1280px+) - max-width containers centered

## Accessibility

- Kontras tinggi untuk neon text on dark (WCAG AA minimum)
- Focus states jelas dengan outline-cyan-400
- Keyboard navigation untuk menu dan forms
- aria-labels untuk icon buttons
- Skip-to-content link

---

**Key Principle**: Modern, profesional, futuristik dengan neon aesthetic yang konsisten - setiap halaman harus terasa premium tapi tetap usable dan cepat.