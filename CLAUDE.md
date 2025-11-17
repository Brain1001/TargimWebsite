# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a one-page corporate website for **ИК ТЭС** - a construction company specializing in excavation services (котлованы). The project is built with **Next.js 14**, **Tailwind CSS**, and uses **JavaScript** (not TypeScript).

**Key Characteristics:**
- One-page website with fullscreen sections (each section = 100vh)
- Static content (no admin panel required)
- Responsive design with mobile-first approach
- Image optimization and SEO focus
- Dark, modern design inspired by industrial/construction aesthetics
- Emphasis on machinery, results, and professional execution

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS (with custom color palette)
- **Icons:** Lucide React
- **Language:** JavaScript (no TypeScript)
- **Image Optimization:** Next.js Image component
- **Animations:** Framer Motion (optional, for smooth transitions)

## Brand Identity & Design System

### Color Palette
The design is based on the company logo's orange accent combined with dark industrial tones:

```css
/* Primary Colors */
--primary-dark: #1A1A1D;        /* Main dark background (almost black) */
--primary-gray: #2D2D30;        /* Secondary dark gray (for alternating sections) */

/* Accent Colors */
--accent-orange: #F49B5C;       /* Brand orange from logo - main accent */
--accent-orange-dark: #E07B3C;  /* Darker orange for hover states */
--accent-orange-light: #FFB27D; /* Lighter orange for highlights */

/* Text Colors */
--text-white: #FFFFFF;          /* Primary text on dark backgrounds */
--text-gray: #CCCCCC;           /* Secondary text, descriptions */

/* Background Colors */
--bg-light: #F5F5F5;            /* Light background (Contact section) */
--overlay: rgba(26, 26, 29, 0.75); /* Dark overlay for photos */
```

### Design Principles
1. **Show Results, Not Dirt**: Focus on machinery, finished projects, and professional execution rather than excavation pits
2. **Dramatic Photography**: Use golden hour shots, drone footage, silhouettes of equipment
3. **Industrial Modern**: Clean lines, bold typography, generous whitespace
4. **Energy & Motion**: Orange accent color conveys activity, energy, and construction industry standards
5. **B2B Professional**: Serious, trustworthy, but energetic and modern

### Visual Content Strategy
**DO photograph:**
- Excavators/bulldozers during golden hour
- Machinery from drone perspective (shows scale)
- Finished foundations and prepared sites (results)
- Team in safety gear with equipment
- Close-ups of machinery details (bucket, tracks, hydraulics)
- Before/After comparisons

**DON'T photograph:**
- Empty pits without context
- Muddy, chaotic sites
- Unflattering angles of dirt

**Alternative visuals:**
- Black & white photos with orange color accent
- Geometric illustrations/infographics
- Technical drawings/blueprints
- Macro shots of textures (gravel, earth, metal)

## Project Structure

```
ik-tes/
├── app/
│   ├── layout.js               # Root layout (Header wrapper, metadata)
│   ├── page.js                 # Main page (all sections)
│   └── globals.css             # Global styles + Tailwind imports + CSS variables
│
├── components/
│   ├── sections/               # Page sections (fullscreen, 100vh each)
│   │   ├── Hero.js             # Section 1: Hero with CTA & info blocks
│   │   ├── Services.js         # Section 2: Service offerings (excavation types)
│   │   ├── Process.js          # Section 3: Work process/methodology
│   │   ├── Portfolio.js        # Section 4: Completed projects (Before/After)
│   │   └── Contact.js          # Section 5: Contact form + locations
│   │
│   ├── Header.js               # Sticky navigation header (dark, with logo)
│   ├── PageNumber.js           # Fixed page number indicator (01-05)
│   └── ui/                     # Reusable UI components
│       ├── Button.js           # Primary, Secondary, Link button variants
│       ├── Card.js             # Service/Equipment cards with hover effects
│       ├── IconBlock.js        # Icon + text information blocks
│       └── SectionHeading.js   # Heading with decorative orange dot
│
├── public/
│   └── images/                 # Project photos, equipment, logo
│       ├── logo.png            # Company logo (orange flame symbol)
│       ├── hero/               # Hero section backgrounds
│       ├── equipment/          # Machinery photos
│       └── projects/           # Completed project photos
│
├── lib/
│   └── utils.js                # Utility functions & helpers
│
├── analyses.md                 # Design analysis of Multicold.ru (reference)
├── next.config.js
├── tailwind.config.js
└── package.json
```

## Website Sections (5 Fullscreen Sections)

### Section 1: Hero
- **Background:** Dramatic excavator photo (golden hour/drone shot) with dark overlay
  - **IMPORTANT:** Header and Hero share the same background image - they should appear as one unified section
  - Header overlays on top of Hero background (position: fixed with transparent/semi-transparent background)
  - Background image should extend from top of page (behind Header) through entire Hero section
  - When Hero background image is added, Header should have `bg-transparent` or `bg-primary-dark/80` with `backdrop-blur-sm` to maintain readability while showing the background through
- **Content:**
  - Large heading: "Земляные работы любой сложности"
  - Subheading: "От разметки до вывоза грунта"
  - Primary CTA button (orange)
  - 2 info blocks with icons:
    - 📄 Скачать прайс
    - 🧮 Рассчитать стоимость

### Section 2: Services (Услуги)
- **Background:** Dark solid (#1A1A1D) OR construction site from above
- **Content:**
  - Heading: "Наши услуги"
  - Horizontal slider/grid with service cards:
    - Котлованы под фундамент (foundations)
    - Планировка участка (site preparation)
    - Траншеи под коммуникации (trenches)
  - Each card: Icon (orange) + Title + Description + Specs

### Section 3: Work Process (Процесс работы)
- **Background:** Photo of surveyor/geodesist with equipment
- **Content:**
  - Heading: "Работаем по технологии"
  - 4-step process with icons:
    1. 📐 Выезд инженера (survey, assessment)
    2. 📋 Смета и договор (transparent pricing)
    3. 🚜 Земляные работы (modern equipment)
    4. ✅ Сдача объекта (quality check, documents)

### Section 4: Portfolio (Реализованные проекты)
- **Background:** Photo of finished foundation/prepared site
- **Content:**
  - Heading: "Реализованные проекты"
  - Grid of completed projects (2-3 columns):
    - Project cards with before/after or final result
    - Specs: м³ excavated, location, type
  - Focus on RESULTS, not dirt

### Section 5: Contact (Контакты)
- **Background:** Light (#F5F5F5) - breaks from dark theme
- **Content:**
  - Heading: "Контакты"
  - Contact form (name, phone, email, message)
  - Contact information (phone, email, address)
  - Orange CTA button for form submission

**Navigation:**
- Sticky header (dark #1A1A1D) with:
  - Logo (orange flame symbol + white text)
  - Navigation menu: Услуги | Процесс | Проекты | Контакты
  - Phone number + Email
  - CTA button: "Заказать звонок" (orange border, white text)
  - Mobile: Hamburger menu

**Fixed Elements:**
- Page number indicator (right side): 01, 02, 03, 04, 05 in orange (#F49B5C)

## Key Implementation Guidelines

### Fullscreen Sections
- Use `min-h-screen` or `h-screen` classes for section containers
- Implement smooth scrolling behavior between sections (`scroll-behavior: smooth`)
- Each section must have proper padding (80-120px vertical)
- Alternate between dark backgrounds and photo backgrounds with overlay
- Section order: Photo → Dark → Photo → Dark... (except Contact = Light)

### Responsive Design
- Mobile-first approach using Tailwind responsive prefixes
- Test on mobile, tablet, and desktop viewports
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Header: Hamburger menu on mobile, full horizontal menu on desktop
- Cards: 1 column mobile, 2 columns tablet, 3-4 columns desktop
- Font sizes scale down on mobile (h1: 36px → 60px desktop)

### Color Usage Guidelines
**Primary dark (#1A1A1D):**
- Header background
- Odd-numbered sections (2, 4)
- Text on light backgrounds

**Secondary gray (#2D2D30):**
- Card backgrounds on dark sections
- Alternative section backgrounds
- Footer (if used)

**Orange accent (#F49B5C):**
- All CTA buttons (primary)
- All icons in IconBlocks
- Hover states for links
- Page number indicator
- Decorative dot before headings (●)
- Border on card hover

**When to use each button style:**
- Primary (filled orange): Main CTAs, form submit
- Secondary (border orange): Secondary actions, "Learn more"
- Link (text orange): In-text links, "Read more →"

### Image Optimization
- Use Next.js `<Image>` component for all images
- Background images: Use `fill` prop with `object-cover`
- Compress all images (target: <300KB per image)
- Use WebP format when possible
- Include descriptive alt text in Russian
- Store images in `/public/images/` with organized subfolders

### Typography & Spacing
**Font hierarchy:**
- h1: 48-72px, font-weight: 700, white
- h2: 36-48px, font-weight: 700, white
- h3: 24-30px, font-weight: 600, white
- Body: 16-18px, font-weight: 400, gray (#CCCCCC)
- Use modern sans-serif: Inter, Segoe UI, or system font stack

**Spacing:**
- Section padding: 80-120px vertical
- Between elements: 40-60px
- Between cards: 24-32px
- Button padding: 14px 32px
- Card padding: 30-40px

### Animation & Interactions
- Smooth transitions: `transition-all duration-300`
- Button hover: Slight scale + shadow (`transform: translateY(-2px)`)
- Card hover: Orange border appears
- Icon hover: Glow effect (optional: `filter: drop-shadow`)
- Page transitions: Smooth scroll between sections
- Loading states: Orange spinner/skeleton

## Project Checklist Before Launch

### Content

#### Общие требования:
- [ ] Добавить информацию о компании (ИК ТЭС)
- [ ] Добавить телефон, email, физический адрес

#### Логотип:
- [ ] Создать/добавить логотип компании в `/public/images/logo.png`
  - **Что:** Оранжевый символ пламени + белый текст "ИК ТЭС"
  - **Формат:** PNG с прозрачным фоном
  - **Размер:** ~200x60px (или пропорционально)
  - **Оптимизация:** Сжатый, <50KB

#### Hero секция (Section 1) - картинки:
- [ ] Фоновое изображение для Hero секции → `/public/images/hero/excavator.jpg`
  - **Что:** Драматичное фото экскаватора (золотой час/съемка с дрона)
  - **Размер:** Минимум 1920x1080px, лучше 2560x1440px (для retina дисплеев)
  - **Формат:** WebP (или JPG как fallback)
  - **Оптимизация:** <300KB после сжатия
  - **Композиция:** Показать масштаб техники, силуэт на фоне неба
  - **Оверлей:** Темный (75% прозрачность) будет добавлен через CSS

#### Services секция (Section 2) - картинки:
- [ ] Фоновое изображение (опционально) → `/public/images/services/site-aerial.jpg`
  - **Что:** Стройка с высоты птичьего полета
  - **Размер:** 1920x1080px
  - **Формат:** WebP
  - **Оптимизация:** <250KB
  - **Примечание:** Можно использовать просто темный фон (#1A1A1D)

- [ ] Написать описания услуг:
  - Котлованы под фундамент (описание + спецификации)
  - Планировка участка (описание + спецификации)
  - Траншеи под коммуникации (описание + спецификации)
  - **Иконки:** Используем Lucide React (не нужны картинки)

#### Process секция (Section 3) - картинки:
- [ ] Фоновое изображение для Process секции → `/public/images/process/surveyor.jpg`
  - **Что:** Геодезист/инженер с оборудованием на объекте
  - **Размер:** 1920x1080px
  - **Формат:** WebP
  - **Оптимизация:** <300KB
  - **Композиция:** Профессионал в каске с геодезическим оборудованием
  - **Иконки для 4 шагов:** Используем Lucide React (не нужны картинки)

#### Portfolio секция (Section 4) - картинки:
- [ ] Фоновое изображение для Portfolio секции → `/public/images/portfolio/foundation-bg.jpg`
  - **Что:** Готовый фундамент или подготовленный участок (показать РЕЗУЛЬТАТ)
  - **Размер:** 1920x1080px
  - **Формат:** WebP
  - **Оптимизация:** <300KB

- [ ] Фотографии завершенных проектов (2-6 проектов) → `/public/images/projects/`
  - **Формат файлов:** `project-01.jpg`, `project-02.jpg` и т.д.
  - **Размер каждой:** 800x600px (или 4:3 соотношение)
  - **Формат:** WebP
  - **Оптимизация:** <200KB каждая
  - **Контент:** Before/After или финальный результат работ
  - **Примеры:** Готовые котлованы, подготовленные участки, траншеи с коммуникациями
  - **Важно:** Показывать профессиональный результат, не просто ямы

- [ ] Для каждого проекта подготовить данные:
  - Количество м³ выкопанного грунта
  - Локация (город/район)
  - Тип работ

#### Contact секция (Section 5) - картинки:
- [ ] Картинки не требуются (светлый фон #F5F5F5)

### Testing
- [ ] Test on mobile (320px, 375px, 414px widths)
- [ ] Test on tablet (768px, 1024px)
- [ ] Test on desktop (1280px, 1920px+)
- [ ] Verify all links work (navigation, CTA buttons)
- [ ] Test contact form submission
- [ ] Check loading times and image optimization
- [ ] Verify smooth scrolling between sections
- [ ] Test hover states on all interactive elements

## Important Notes

- **No TypeScript**: This project uses JavaScript only (.js files, not .tsx)
- **Static Content**: No database or CMS required
- **Russian Language**: All content, meta tags, and alt text should be in Russian
- **Dark Theme**: Primary design uses dark backgrounds with orange accents
- **B2B Focus**: Professional, trustworthy tone; emphasis on reliability and modern equipment
- **Mobile-First**: Design and test mobile experience first, then scale up
- **Performance**: Prioritize fast loading times and smooth interactions
- **Accessibility**: Use semantic HTML, proper heading hierarchy, descriptive alt text


